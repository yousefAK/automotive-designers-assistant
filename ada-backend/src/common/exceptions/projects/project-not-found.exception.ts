import { HttpStatus } from '@nestjs/common';
import { AppException } from '../app.exception';
import { ErrorCode } from '../../enums/error-code.enum';

export class ProjectNotFoundException extends AppException {
  constructor() {
    super('Project not found', ErrorCode.NOT_FOUND, HttpStatus.NOT_FOUND);
  }
}
