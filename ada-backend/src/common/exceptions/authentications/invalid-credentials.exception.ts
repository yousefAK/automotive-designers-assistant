import { HttpStatus } from '@nestjs/common';
import { AppException } from '../app.exception';
import { ErrorCode } from '../../enums/error-code.enum';

export class InvalidCredentialsException extends AppException {
  constructor() {
    super(
      'invalid credentials',
      ErrorCode.InvalidCredentials,
      HttpStatus.UNAUTHORIZED,
    );
  }
}
