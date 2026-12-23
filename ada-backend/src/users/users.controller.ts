import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service';
import { CurrentUserId } from '../common/decorators/current-user-id.decorator';
import { UserResponseDto } from '../outputs/user-response.dto';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { SwaggerDataResponse } from '../common/decorators/swagger-data-response.decorator';
import { ErrorResponseDto } from '../outputs/error-response.dto';

@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /** Returns the data of the logged-in user */
  @Get('user')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get the logged-in user info' })
  @SwaggerDataResponse(UserResponseDto)
  @ApiUnauthorizedResponse({ type: ErrorResponseDto })
  async getUser(
    @CurrentUserId() userId: string,
  ): Promise<{ data: UserResponseDto }> {
    return { data: await this.usersService.getUser(userId) };
  }
}
