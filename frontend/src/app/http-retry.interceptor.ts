import type { HttpInterceptorFn } from '@angular/common/http';
import { retry, throwError, timer } from 'rxjs';

// Retry only transient failures: a dropped connection (status 0) or a server error (>= 500).
// 4xx are deliberate responses (401 unauthenticated, 403, 400, 404, 409) and must not be retried.
export const RETRY_LIMIT = 2;
export function retryableStatus(status: number): boolean {
  return status === 0 || status >= 500;
}
export const retryDelayMs = (attempt: number) => 300 * attempt;

// Resilience for flaky mobile networks: transparently retry idempotent GETs with a short backoff.
// Mutations (POST/PUT/DELETE) are never retried, to avoid duplicate writes.
export const httpRetryInterceptor: HttpInterceptorFn = (req, next) =>
  req.method !== 'GET'
    ? next(req)
    : next(req).pipe(
        retry({
          count: RETRY_LIMIT,
          delay: (error, attempt) =>
            retryableStatus(error?.status ?? 0) ? timer(retryDelayMs(attempt)) : throwError(() => error)
        })
      );
