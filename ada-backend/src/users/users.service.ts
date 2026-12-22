import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma/prisma.service';
import { UnauthorizedException } from '../common/exceptions/authentications/unauthorized.exception';
import { UserResponseDto } from '../outputs/user-response.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prismaService: PrismaService) {}

  /**
   * Returns the name and email of a user. Never reads the password.
   *
   * @throws UnauthorizedException if the user no longer exists
   */
  async getUser(id: string): Promise<UserResponseDto> {
    const user = await this.prismaService.user.findUnique({
      where: { id },
      select: { name: true, email: true },
    });
    if (!user) {
      throw new UnauthorizedException();
    }

    return user;
  }
}
