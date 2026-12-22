import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
    @Get()
    healthCheck(): { data: { status: string } } {
        return { data: { status: 'ok' } };
    }
}
