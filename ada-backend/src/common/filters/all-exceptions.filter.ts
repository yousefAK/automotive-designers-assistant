import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { AppException } from '../exceptions/app.exception';
import { HttpAdapterHost } from '@nestjs/core';
import { ErrorCode } from '../enums/error-code.enum';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  constructor(private readonly adapterHost: HttpAdapterHost) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const { httpAdapter } = this.adapterHost;

    // The exception is instance of our global exception class.
    if (exception instanceof AppException) {
      httpAdapter.reply(
        response,
        exception.getResponse(),
        exception.getStatus(),
      );

      return;
    }

    // Determine the HTTP status
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;
    if (status >= 500) {
      // The details go to the log only, never to the client.
      this.logger.error(
        'Unexpected error',
        exception instanceof Error ? exception.stack : exception,
      );
      httpAdapter.reply(
        response,
        { message: 'Something went wrong', code: ErrorCode.UNEXPECTED_ERROR },
        status,
      );
      return;
    }

    const code = status === 404 ? ErrorCode.NOT_FOUND : ErrorCode.BAD_REQUEST;
    const body =
      exception instanceof HttpException ? exception.getResponse() : undefined;

    // TODO check best way to show and return validations errors.
    if (
      typeof body === 'object' &&
      body !== null &&
      'message' in body &&
      Array.isArray(body.message)
    ) {
      httpAdapter.reply(
        response,
        {
          message: 'Validation failed',
          errors: body.message,
          code,
        },
        status,
      );
      return;
    }

    httpAdapter.reply(
      response,
      {
        message: exception instanceof Error ? exception.message : 'Bad Request',
        code,
      },
      status,
    );
  }
}
