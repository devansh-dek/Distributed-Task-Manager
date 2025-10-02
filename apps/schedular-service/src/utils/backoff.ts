/**
 * Calculates exponential backoff delay with jitter
 * @param attempt The current retry attempt (starts from 1)
 * @param baseDelay The base delay in milliseconds (default: 1000ms)
 * @param maxDelay The maximum delay in milliseconds (default: 300000ms = 5 minutes)
 * @param jitterFactor The jitter factor for randomization (default: 0.1 = 10%)
 * @returns The calculated delay in milliseconds
 */
export function calculateExponentialBackoff(
  attempt: number,
  baseDelay: number = 1000,
  maxDelay: number = 300000, // 5 minutes
  jitterFactor: number = 0.1
): number {
  // Calculate exponential delay: baseDelay * (2 ^ attempt)
  const exponentialDelay = baseDelay * Math.pow(2, attempt - 1);
  
  // Apply maximum delay cap
  const cappedDelay = Math.min(exponentialDelay, maxDelay);
  
  // Add jitter to prevent thundering herd
  const jitter = cappedDelay * jitterFactor * Math.random();
  const finalDelay = cappedDelay + jitter;
  
  return Math.floor(finalDelay);
}

/**
 * Calculates the next retry time based on current time and backoff delay
 * @param currentTime The current time (default: new Date())
 * @param backoffDelay The backoff delay in milliseconds
 * @returns The next retry time as a Date object
 */
export function calculateNextRetryTime(
  currentTime: Date = new Date(),
  backoffDelay: number
): Date {
  return new Date(currentTime.getTime() + backoffDelay);
}

/**
 * Checks if a task is ready for retry based on its nextRetryAt time
 * @param nextRetryAt The next retry time
 * @param currentTime The current time (default: new Date())
 * @returns True if the task is ready for retry, false otherwise
 */
export function isReadyForRetry(
  nextRetryAt: Date | undefined,
  currentTime: Date = new Date()
): boolean {
  if (!nextRetryAt) {
    return true; // If no nextRetryAt is set, it's ready for immediate retry
  }
  
  return currentTime >= nextRetryAt;
}
