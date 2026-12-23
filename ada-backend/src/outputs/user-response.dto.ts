import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
  @ApiProperty({ example: 'test@yopmail.com' })
  email!: string;

  @ApiProperty({ example: 'John Doe' })
  name!: string;
}
