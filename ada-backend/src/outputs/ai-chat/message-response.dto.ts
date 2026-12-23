import { ApiProperty } from '@nestjs/swagger';
import { MessageRole } from '@prisma/client';

export class MessageResponseDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ enum: MessageRole })
  role!: MessageRole;

  @ApiProperty()
  content!: string;

  @ApiProperty()
  createdAt!: Date;
}
