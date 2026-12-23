import { HttpStatus } from '@nestjs/common';
import { AppException } from '../app.exception';
import { ErrorCode } from '../../enums/error-code.enum';

export class AiConfigurationException extends AppException {
  constructor() {
    super(
      'AI Provider configuration is invalid',
      ErrorCode.AI_CONFIGURATION_ERROR,
      HttpStatus.BAD_REQUEST,
    );
  }
}
