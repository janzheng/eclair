/**
 * Task Processor Registry
 *
 * Registry pattern for different task type processors.
 */

import type { TaskType, TaskProcessor } from "./types.ts";

/**
 * ProcessorRegistry - Manages processors for different task types
 */
export class ProcessorRegistry {
  private processors: Map<TaskType, TaskProcessor<unknown, unknown>> = new Map();

  /**
   * Register a processor for a task type
   */
  register<TInput, TResult>(
    type: TaskType,
    processor: TaskProcessor<TInput, TResult>
  ): void {
    this.processors.set(type, processor as TaskProcessor<unknown, unknown>);
  }

  /**
   * Get a processor for a task type
   */
  get<TInput, TResult>(type: TaskType): TaskProcessor<TInput, TResult> | undefined {
    return this.processors.get(type) as TaskProcessor<TInput, TResult> | undefined;
  }

  /**
   * Check if a processor exists for a task type
   */
  has(type: TaskType): boolean {
    return this.processors.has(type);
  }

  /**
   * Get all registered task types
   */
  types(): TaskType[] {
    return Array.from(this.processors.keys());
  }
}
