import { ApiProperty } from '@nestjs/swagger';
import { ErrorCode } from '../common/enums/error-code.enum';

/** Describes errors in Swagger. */
export class ErrorResponseDto {
  @ApiProperty()
  message!: string;

  @ApiProperty({ enum: ErrorCode })
  code!: ErrorCode;

  @ApiProperty({
    selfRequired: false,
    type: 'object',
    additionalProperties: { type: 'array', items: { type: 'string' } },
  })
  errors?: Record<string, string[]>;
}
