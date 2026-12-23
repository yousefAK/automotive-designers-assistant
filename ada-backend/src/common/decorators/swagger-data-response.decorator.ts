import { applyDecorators, HttpStatus, Type } from '@nestjs/common';
import { ApiExtraModels, ApiResponse, getSchemaPath } from '@nestjs/swagger';

/** a successful `{ data: ... }` answer in Swagger. */
export const SwaggerDataResponse = (
  dto: Type,
  status = HttpStatus.OK,
): MethodDecorator & ClassDecorator =>
  applyDecorators(
    ApiExtraModels(dto),
    ApiResponse({
      status,
      schema: {
        required: ['data'],
        properties: { data: { $ref: getSchemaPath(dto) } },
      },
    }),
  );
