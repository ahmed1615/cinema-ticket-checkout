import * as fs from "node:fs";
import * as path from "node:path";

const LOCKS_DIR = path.resolve(process.cwd(), ".locks");
const STALE_THRESHOLD_MS = 120_000;
const MIN_BACKOFF_MS = 200;
const MAX_BACKOFF_MS = 500;

/**
 * Acquires a file-system-based mutex lock using atomic `fs.mkdirSync`.
 * POSIX guarantees that mkdir is atomic — only one process succeeds when
 * multiple attempt the same path simultaneously.
 *
 * Use this to serialize access to shared resources across Playwright workers
 * (e.g., exclusive test data, rate-limited APIs, shared state files).
 *
 * @param name - Logical lock name (e.g. 'checkout-slot'). Creates `.locks/{name}.lock/`
 * @param timeoutMs - Maximum time to wait for the lock (default: 90s)
 * @returns A `release` function that removes the lock directory
 *
 * @example
 * ```typescript
 * const release = await acquireLock('exclusive-resource');
 * try {
 *   // ... use the exclusive resource
 * } finally {
 *   release();
 * }
 * ```
 */
export async function acquireLock(
  name: string,
  timeoutMs: number = 90_000,
): Promise<() => void> {
  const lockPath = path.join(LOCKS_DIR, `${name}.lock`);

  fs.mkdirSync(LOCKS_DIR, { recursive: true });

  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    try {
      fs.mkdirSync(lockPath);
      return () => {
        try {
          fs.rmdirSync(lockPath);
        } catch {
          // Lock already released — safe to ignore
        }
      };
    } catch (err: unknown) {
      if ((err as { code?: string }).code === "EEXIST") {
        try {
          const stat = fs.statSync(lockPath);
          if (Date.now() - stat.mtimeMs > STALE_THRESHOLD_MS) {
            fs.rmdirSync(lockPath);
            console.warn(
              `⚠️ [Semaphore] Removed stale lock: ${name} (age > ${STALE_THRESHOLD_MS / 1000}s)`,
            );
            continue;
          }
        } catch {
          continue;
        }

        const backoff =
          MIN_BACKOFF_MS + Math.random() * (MAX_BACKOFF_MS - MIN_BACKOFF_MS);
        await new Promise((resolve) => setTimeout(resolve, backoff));
      } else {
        throw err;
      }
    }
  }

  throw new Error(
    `[Semaphore] Timeout acquiring lock '${name}' after ${timeoutMs}ms`,
  );
}
