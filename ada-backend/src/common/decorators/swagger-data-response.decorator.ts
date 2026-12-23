import { applyDecorators, Type } from '@nestjs/common';
import { ApiExtraModels, ApiOkResponse, getSchemaPath } from '@nestjs/swagger';

/** a successful `{ data: ... }` answer in Swagger. */
export const SwaggerDataResponse = (
  dto: Type,
): MethodDecorator & ClassDecorator =>
  applyDecorators(
    ApiExtraModels(dto),
    ApiOkResponse({
      schema: {
        required: ['data'],
        properties: { data: { $ref: getSchemaPath(dto) } },
      },
    }),
  );
