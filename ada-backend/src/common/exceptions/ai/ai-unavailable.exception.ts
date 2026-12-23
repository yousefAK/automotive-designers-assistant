import { HttpStatus } from '@nestjs/common';
import { AppException } from '../app.exception';
import { ErrorCode } from '../../enums/error-code.enum';

export class AiUnavailableException extends AppException {
  constructor() {
    super(
      'The AI assistant is not available',
      ErrorCode.AI_UNAVAILABLE,
      HttpStatus.BAD_REQUEST,
    );
  }
}
