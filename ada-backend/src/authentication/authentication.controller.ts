import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthenticationService } from './authentication.service';
import { LoginDto } from '../inputs/login.dto';
import { LoginResponseDto } from '../outputs/login-response.dto';
import { Public } from '../common/decorators/public.decorator';
import { ApiOperation, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { SwaggerDataResponse } from '../common/decorators/swagger-data-response.decorator';
import { ErrorResponseDto } from '../outputs/error-response.dto';

@Controller()
export class AuthenticationController {
  constructor(private readonly authenticationService: AuthenticationService) {}

  /** Checks the email and password and returns an access token. */
  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Authorize and get an access token (public)' })
  @SwaggerDataResponse(LoginResponseDto)
  @ApiUnauthorizedResponse({
    type: ErrorResponseDto,
    description: 'unauthorized',
  })
  async login(@Body() dto: LoginDto): Promise<{ data: LoginResponseDto }> {
    return { data: await this.authenticationService.login(dto) };
  }
}
