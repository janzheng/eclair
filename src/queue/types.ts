/**
 * Task Queue Types
 *
 * Type definitions for the task queue system.
 */

export type TaskType = 'fetch' | 'inference' | 'execute' | 'python';
export type TaskStatus = 'pending' | 'running' | 'completed' | 'error' | 'cancelled';

export interface Task<TInput = unknown, TResult = unknown> {
  id: string;
  type: TaskType;
  status: TaskStatus;
  priority: number;  // Higher = more urgent (default: 0)
  input: TInput;
  result: TResult | null;
  error: string | null;
  createdAt: number;
  startedAt: number | null;
  completedAt: number | null;
  abortController?: AbortController;
}

export interface TaskStats {
  pending: number;
  running: number;
  completed: number;
  error: number;
  cancelled: number;
  total: number;
}

export type TaskProcessor<TInput, TResult> = (
  input: TInput,
  signal: AbortSignal
) => Promise<TResult>;

// Specific task input types
export interface FetchTaskInput {
  url: string;
  options?: RequestInit;
  binary?: boolean;
  skipCache?: boolean;
  forceRefresh?: boolean;
}

export interface InferenceTaskInput {
  message: string;
  cells?: Array<{ type: string; content: string; id: string }>;
}

export interface ExecuteTaskInput {
  code: string;
  context?: Record<string, unknown>;
}

export interface PythonTaskInput {
  code: string;
  packages?: string[];
  context?: Record<string, unknown>;
}
