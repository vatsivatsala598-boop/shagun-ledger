// Raised when user input fails validation so the UI can show a clear message.
export class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

// Raised when browser storage is unavailable or holds unreadable data.
export class StorageError extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = 'StorageError';
  }
}
