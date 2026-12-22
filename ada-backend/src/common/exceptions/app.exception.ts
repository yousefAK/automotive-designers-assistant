import { HttpException, HttpStatus } from '@nestjs/common';
import { ErrorCode } from '../enums/error-code.enum';

/** Base exception class for the application  */
export abstract class AppException extends HttpException {
  protected constructor(
    message: string,
    code: ErrorCode,
    status: HttpStatus,
    errors?: Record<string, string[]>,
  ) {
    super({ message, code, errors }, status);
  }
}
