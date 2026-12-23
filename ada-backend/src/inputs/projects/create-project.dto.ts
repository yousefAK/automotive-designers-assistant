import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateProjectDto {
  @ApiProperty({ example: 'Premium SUV interior', maxLength: 510 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(510)
  title!: string;

  @ApiPropertyOptional({
    example:
      'This project is about designing a premium SUV interior with a focus on luxury and comfort.',
    maxLength: 2000,
  })
  @IsOptional()
  @IsString()
  // We don't have limit put let us just use 2000 for testing now.
  @MaxLength(2000)
  description!: string;
}
