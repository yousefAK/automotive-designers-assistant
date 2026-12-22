import { CustomDecorator, SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';

/** endpoint decorator to mark it as public*/
export const Public = (): CustomDecorator => SetMetadata(IS_PUBLIC_KEY, true);
