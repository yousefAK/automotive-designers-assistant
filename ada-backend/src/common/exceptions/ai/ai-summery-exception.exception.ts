import { HttpStatus } from '@nestjs/common';
import { AppException } from '../app.exception';
import { ErrorCode } from '../../enums/error-code.enum';

export class AiSummaryException extends AppException {
  constructor() {
    super(
      'The AI summary is not available',
      ErrorCode.AI_SUMMARY_UNAVAILABLE,
      HttpStatus.BAD_REQUEST,
    );
  }
}
