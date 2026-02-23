/**
 * Task Store
 *
 * In-memory storage for tasks with lifecycle management.
 */

import type { Task, TaskStatus, TaskStats } from "./types.ts";

/**
 * Generate a unique task ID
 */
function generateTaskId(): string {
  return `task_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * TaskStore - In-memory task storage with lifecycle management
 */
export class TaskStore {
  private tasks: Map<string, Task> = new Map();
  private maxCompletedTasks = 100; // Keep last N completed tasks for debugging

  /**
   * Create a new task
   */
  create<TInput, TResult>(
    type: Task['type'],
    input: TInput,
    priority = 0
  ): Task<TInput, TResult> {
    const task: Task<TInput, TResult> = {
      id: generateTaskId(),
      type,
      status: 'pending',
      priority,
      input,
      result: null,
      error: null,
      createdAt: Date.now(),
      startedAt: null,
      completedAt: null,
      abortController: new AbortController(),
    };

    this.tasks.set(task.id, task as Task);
    this.cleanup();

    return task;
  }

  /**
   * Get a task by ID
   */
  get<TInput, TResult>(id: string): Task<TInput, TResult> | undefined {
    return this.tasks.get(id) as Task<TInput, TResult> | undefined;
  }

  /**
   * Update task status
   */
  setStatus(id: string, status: TaskStatus): void {
    const task = this.tasks.get(id);
    if (task) {
      task.status = status;
      if (status === 'running') {
        task.startedAt = Date.now();
      } else if (status === 'completed' || status === 'error' || status === 'cancelled') {
        task.completedAt = Date.now();
      }
    }
  }

  /**
   * Set task result
   */
  setResult<TResult>(id: string, result: TResult): void {
    const task = this.tasks.get(id);
    if (task) {
      task.result = result;
      task.status = 'completed';
      task.completedAt = Date.now();
    }
  }

  /**
   * Set task error
   */
  setError(id: string, error: string): void {
    const task = this.tasks.get(id);
    if (task) {
      task.error = error;
      task.status = 'error';
      task.completedAt = Date.now();
    }
  }

  /**
   * Cancel a task
   */
  cancel(id: string): boolean {
    const task = this.tasks.get(id);
    if (task && (task.status === 'pending' || task.status === 'running')) {
      task.abortController?.abort();
      task.status = 'cancelled';
      task.completedAt = Date.now();
      return true;
    }
    return false;
  }

  /**
   * Get all tasks by status
   */
  getByStatus(status: TaskStatus): Task[] {
    return Array.from(this.tasks.values()).filter(t => t.status === status);
  }

  /**
   * Get all pending tasks sorted by priority (highest first)
   */
  getPending(): Task[] {
    return this.getByStatus('pending').sort((a, b) => b.priority - a.priority);
  }

  /**
   * Get all running tasks
   */
  getRunning(): Task[] {
    return this.getByStatus('running');
  }

  /**
   * Get task statistics
   */
  stats(): TaskStats {
    const tasks = Array.from(this.tasks.values());
    return {
      pending: tasks.filter(t => t.status === 'pending').length,
      running: tasks.filter(t => t.status === 'running').length,
      completed: tasks.filter(t => t.status === 'completed').length,
      error: tasks.filter(t => t.status === 'error').length,
      cancelled: tasks.filter(t => t.status === 'cancelled').length,
      total: tasks.length,
    };
  }

  /**
   * Clean up old completed tasks to prevent memory growth
   */
  private cleanup(): void {
    const completedTasks = Array.from(this.tasks.values())
      .filter(t => t.status === 'completed' || t.status === 'error' || t.status === 'cancelled')
      .sort((a, b) => (b.completedAt || 0) - (a.completedAt || 0));

    // Remove oldest completed tasks beyond the limit
    if (completedTasks.length > this.maxCompletedTasks) {
      const toRemove = completedTasks.slice(this.maxCompletedTasks);
      for (const task of toRemove) {
        this.tasks.delete(task.id);
      }
    }
  }

  /**
   * Clear all tasks
   */
  clear(): number {
    const count = this.tasks.size;
    // Cancel any running tasks
    for (const task of this.tasks.values()) {
      if (task.status === 'running' || task.status === 'pending') {
        task.abortController?.abort();
      }
    }
    this.tasks.clear();
    return count;
  }
}
