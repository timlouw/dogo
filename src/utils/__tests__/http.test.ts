import { describe, it, expect } from 'vitest';
import { HttpError } from '../http';

describe('HttpError', () => {
  it('sets the message and statusCode', () => {
    const error = new HttpError(404, 'Not Found');
    expect(error.message).toBe('Not Found');
    expect(error.statusCode).toBe(404);
  });

  it('extends Error', () => {
    const error = new HttpError(500, 'Server Error');
    expect(error).toBeInstanceOf(Error);
  });

  it('works with different status codes', () => {
    const error = new HttpError(403, 'Forbidden');
    expect(error.statusCode).toBe(403);
    expect(error.message).toBe('Forbidden');
  });
});
