import crypto from "node:crypto";

/** Possible lifecycle states of a process. */
export type ProcessStatus = "pending" | "processing" | "completed";

/** Represents a single queued computation with its inputs, status, and result. */
export interface Process {
  id: string;
  a: number;
  b: number;
  status: ProcessStatus;
  result: number | null;
}

/** Maximum number of processes that can run concurrently. */
const MAX_CONCURRENCY = 5;

/**
 * Manages a pool of concurrent workers that compute the sum of two numbers.
 *
 * When a process is created it is placed in a FIFO queue. Up to {@link MAX_CONCURRENCY}
 * processes run at the same time; any beyond that limit stay in `pending` status
 * until a running worker finishes and drains the next item from the queue.
 *
 * Each worker simulates work by waiting a fixed delay before storing the result.
 */
class ProcessManager {
  /** Stores every process by its UUID. */
  private processes = new Map<string, Process>();

  /** FIFO queue of process IDs waiting to be picked up by a worker. */
  private queue: string[] = [];

  /** Number of workers currently executing. */
  private running = 0;

  /**
   * Enqueue a new process that will sum `a` and `b`.
   * @returns The UUID assigned to the process.
   */
  create(a: number, b: number): string {
    const id = crypto.randomUUID();
    this.processes.set(id, { id, a, b, status: "pending", result: null });
    this.queue.push(id);
    this.drain();
    return id;
  }

  /**
   * Look up a process by its UUID.
   * @returns The process if found, `undefined` otherwise.
   */
  getProcess(id: string): Process | undefined {
    return this.processes.get(id);
  }

  /**
   * Pull items from the queue and start workers until the concurrency cap is
   * reached or the queue is empty.
   */
  private drain(): void {
    while (this.running < MAX_CONCURRENCY && this.queue.length > 0) {
      const id = this.queue.shift()!;
      this.run(id);
    }
  }

  /**
   * Execute a single process: mark it as `processing`, wait the configured
   * delay, compute the sum, mark it as `completed`, and drain the queue again.
   */
  private run(id: string): void {
    const process = this.processes.get(id)!;
    process.status = "processing";
    this.running++;

    setTimeout(() => {
      process.result = process.a + process.b;
      process.status = "completed";
      this.running--;
      this.drain();
    }, 50000);
  }
}

export const processManager = new ProcessManager();
