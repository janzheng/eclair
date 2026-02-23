/**
 * Task Queue Module
 *
 * Main entry point for the task queue system.
 * Provides a unified interface for queuing and executing tasks.
 */

import { TaskStore } from "./store.ts";
import { ProcessorRegistry } from "./processor.ts";
import { RateLimiter, type SemaphoreConfig } from "./semaphore.ts";
import type {
  Task,
  TaskType,
  TaskStatus,
  TaskStats,
  TaskProcessor,
  FetchTaskInput,
  InferenceTaskInput,
  ExecuteTaskInput,
  PythonTaskInput,
} from "./types.ts";

export type {
  Task,
  TaskType,
  TaskStatus,
  TaskStats,
  TaskProcessor,
  FetchTaskInput,
  InferenceTaskInput,
  ExecuteTaskInput,
  PythonTaskInput,
};

export { TaskStore } from "./store.ts";
export { ProcessorRegistry } from "./processor.ts";
export { RateLimiter } from "./semaphore.ts";

export interface TaskQueueConfig extends SemaphoreConfig {
  maxConcurrentTasks?: number; // Max tasks to process concurrently (default: 10)
}

/**
 * TaskQueue - Main interface for queuing and executing tasks
 */
export class TaskQueue {
  private store: TaskStore;
  private registry: ProcessorRegistry;
  private rateLimiter: RateLimiter;
  private maxConcurrent: number;
  private processing = false;

  constructor(config: TaskQueueConfig = {}) {
    this.store = new TaskStore();
    this.registry = new ProcessorRegistry();
    this.rateLimiter = new RateLimiter(config);
    this.maxConcurrent = config.maxConcurrentTasks ?? 10;
  }

  /**
   * Register a processor for a task type
   */
  registerProcessor<TInput, TResult>(
    type: TaskType,
    processor: TaskProcessor<TInput, TResult>
  ): void {
    this.registry.register(type, processor);
  }

  /**
   * Queue a task for execution
   */
  queue<TInput, TResult>(
    type: TaskType,
    input: TInput,
    priority = 0
  ): Task<TInput, TResult> {
    const task = this.store.create<TInput, TResult>(type, input, priority);
    this.processQueue();
    return task;
  }

  /**
   * Queue and wait for a task to complete
   */
  async execute<TInput, TResult>(
    type: TaskType,
    input: TInput,
    priority = 0
  ): Promise<TResult> {
    const task = this.queue<TInput, TResult>(type, input, priority);
    return this.waitForTask<TInput, TResult>(task.id);
  }

  /**
   * Wait for a task to complete
   */
  async waitForTask<TInput, TResult>(taskId: string): Promise<TResult> {
    return new Promise((resolve, reject) => {
      const checkTask = () => {
        const task = this.store.get<TInput, TResult>(taskId);
        if (!task) {
          reject(new Error(`Task ${taskId} not found`));
          return;
        }

        if (task.status === 'completed') {
          resolve(task.result as TResult);
        } else if (task.status === 'error') {
          reject(new Error(task.error || 'Task failed'));
        } else if (task.status === 'cancelled') {
          reject(new Error('Task cancelled'));
        } else {
          // Still pending or running, check again
          setTimeout(checkTask, 10);
        }
      };
      checkTask();
    });
  }

  /**
   * Get a task by ID
   */
  getTask<TInput, TResult>(id: string): Task<TInput, TResult> | undefined {
    return this.store.get<TInput, TResult>(id);
  }

  /**
   * Cancel a task
   */
  cancelTask(id: string): boolean {
    return this.store.cancel(id);
  }

  /**
   * Process the queue
   */
  private async processQueue(): Promise<void> {
    if (this.processing) return;
    this.processing = true;

    try {
      while (true) {
        const running = this.store.getRunning();
        if (running.length >= this.maxConcurrent) {
          // Wait a bit and check again
          await new Promise(resolve => setTimeout(resolve, 10));
          continue;
        }

        const pending = this.store.getPending();
        if (pending.length === 0) {
          break;
        }

        const task = pending[0];
        this.processTask(task);
      }
    } finally {
      this.processing = false;
    }
  }

  /**
   * Process a single task
   */
  private async processTask(task: Task): Promise<void> {
    const processor = this.registry.get(task.type);
    if (!processor) {
      this.store.setError(task.id, `No processor registered for task type: ${task.type}`);
      return;
    }

    this.store.setStatus(task.id, 'running');

    try {
      const signal = task.abortController?.signal || new AbortController().signal;

      let result: unknown;

      // Apply rate limiting based on task type
      if (task.type === 'fetch') {
        const input = task.input as FetchTaskInput;
        result = await this.rateLimiter.runFetch(input.url, () =>
          processor(task.input, signal)
        );
      } else if (task.type === 'inference') {
        result = await this.rateLimiter.runInference(() =>
          processor(task.input, signal)
        );
      } else {
        result = await processor(task.input, signal);
      }

      this.store.setResult(task.id, result);
    } catch (error) {
      if ((error as Error).name === 'AbortError') {
        this.store.setStatus(task.id, 'cancelled');
      } else {
        this.store.setError(task.id, (error as Error).message);
      }
    }
  }

  /**
   * Get queue statistics
   */
  stats(): TaskStats & { processors: TaskType[] } {
    return {
      ...this.store.stats(),
      processors: this.registry.types(),
    };
  }

  /**
   * Clear all tasks
   */
  clear(): number {
    return this.store.clear();
  }
}
