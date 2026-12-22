import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service';
import { CurrentUserId } from '../common/decorators/current-user-id.decorator';
import { UserResponseDto } from '../outputs/user-response.dto';

@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /** Returns the data of the logged-in user */
  @Get('user')
  async getUser(
    @CurrentUserId() userId: string,
  ): Promise<{ data: UserResponseDto }> {
    return { data: await this.usersService.getUser(userId) };
  }
}
