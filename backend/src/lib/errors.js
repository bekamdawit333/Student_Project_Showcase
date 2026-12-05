// The one error form for the whole API (NFR-07):
// { "error": { "code": "...", "message": "...", "field": "..." } }
export class AppError extends Error {
  constructor(status, code, message, field) {
    super(message);
    this.status = status;
    this.code = code;
    this.field = field;
  }
}
