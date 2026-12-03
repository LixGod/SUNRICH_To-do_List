import test from 'node:test';
import assert from 'node:assert/strict';
import { retryableStatus, retryDelayMs, RETRY_LIMIT } from './http-retry.interceptor.ts';

test('only transient failures are retried', () => {
  assert.equal(retryableStatus(0), true);    // dropped connection
  assert.equal(retryableStatus(500), true);  // server error
  assert.equal(retryableStatus(503), true);  // gateway/unavailable
  assert.equal(retryableStatus(401), false); // unauthenticated — handled by session logic, not retried
  assert.equal(retryableStatus(403), false);
  assert.equal(retryableStatus(400), false);
  assert.equal(retryableStatus(404), false);
  assert.equal(retryableStatus(409), false);
});

test('backoff grows with each attempt and attempts are bounded', () => {
  assert.equal(retryDelayMs(1), 300);
  assert.equal(retryDelayMs(2), 600);
  assert.equal(RETRY_LIMIT, 2);
});
