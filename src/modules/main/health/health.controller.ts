import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { HealthCheckService, HttpHealthIndicator, PrismaHealthIndicator, MicroserviceHealthIndicator } from '@nestjs/terminus';
import { PrismaService } from '@lib/prisma/prisma.service';
import { Public } from '../../../common/decorators/public.decorator';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private http: HttpHealthIndicator,
    private prismaHealth: PrismaHealthIndicator,
    private prismaService: PrismaService,
  ) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Check API health status' })
  check() {
    return this.health.check([
      // Check HTTP connectivity
      () => this.http.pingCheck('nestjs-docs', 'https://docs.nestjs.com'),
      
      // Check Database connectivity
      () => this.prismaHealth.pingCheck('database', this.prismaService),
    ]);
  }
}
