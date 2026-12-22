import { HttpStatus } from '@nestjs/common';
import { AppException } from '../app.exception';
import { ErrorCode } from '../../enums/error-code.enum';

export class UnauthorizedException extends AppException {
  constructor() {
    super('unauthorized', ErrorCode.Unauthorized, HttpStatus.UNAUTHORIZED);
  }
}
