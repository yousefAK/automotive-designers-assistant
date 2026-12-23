import { Controller, Get } from '@nestjs/common';
import { Public } from '../../common/decorators/public.decorator';
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';

@Controller('health')
export class HealthController {
  @Public()
  @Get()
  @ApiOperation({
    summary: '(public)',
    description: 'Check the health of the API.',
  })
  @ApiOkResponse({ schema: { example: { data: { status: 'ok' } } } })
  healthCheck(): { data: { status: string } } {
    return { data: { status: 'ok' } };
  }
}
