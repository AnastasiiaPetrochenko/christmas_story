export class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly code: string = 'ERROR',
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = 'HttpError';
  }

  static badRequest(message = 'Bad request', details?: unknown) {
    return new HttpError(400, message, 'BAD_REQUEST', details);
  }
  static unauthorized(message = 'Authentication required') {
    return new HttpError(401, message, 'UNAUTHORIZED');
  }
  static forbidden(message = 'You do not have permission to do that') {
    return new HttpError(403, message, 'FORBIDDEN');
  }
  static notFound(what = 'Resource') {
    return new HttpError(404, `${what} not found`, 'NOT_FOUND');
  }
  static conflict(message: string) {
    return new HttpError(409, message, 'CONFLICT');
  }
}
