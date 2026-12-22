import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma/prisma.service';
import { LoginDto } from '../inputs/login.dto';
import { InvalidCredentialsException } from '../common/exceptions/authentications/invalid-credentials.exception';
import { compare } from 'bcryptjs';
import { User } from '@prisma/client';
import { JwtService } from '@nestjs/jwt';
import { LoginResponseDto } from '../outputs/login-response.dto';

// bcrypt hash for "unknown"
const UNKNOWN_USER_HASH =
  '$2a$10$CwTycUXWue0Thq9StjUM0uJ8e6j6oJ8e6j6oJ8e6j6oJ8e6j6oJ8e';

@Injectable()
export class AuthenticationService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  /**
   * Validates the user credentials.
   *
    @throws InvalidCredentialsException if the credentials are wrong
   */
  async login(dto: LoginDto): Promise<LoginResponseDto> {
    const user = await this.validateUser(dto);

    return { accessToken: await this.generateAccessToken(user.id) };
  }

  private async validateUser(dto: LoginDto): Promise<User> {
    const user = await this.prismaService.user.findUnique({
      where: { email: dto.email },
    });
    if (!user) {
      throw new InvalidCredentialsException();
    }

    const isMatch = await compare(
      dto.password,
      user?.password ?? UNKNOWN_USER_HASH,
    );
    if (!isMatch) {
      throw new InvalidCredentialsException();
    }

    return user;
  }

  private generateAccessToken(userId: string): Promise<string> {
    return this.jwtService.signAsync({ sub: userId });
  }
}
