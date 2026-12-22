import { Controller, Get } from '@nestjs/common';
import { Public } from '../../common/decorators/public.decorator';

@Controller('health')
export class HealthController {
  @Public()
  @Get()
  healthCheck(): { data: { status: string } } {
    return { data: { status: 'ok' } };
  }
}
