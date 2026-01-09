import {
  Controller,
  Get,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { GetReportesUseCase } from '../../application/use-cases/get-reportes.use-case';
import { ReporteResponseDto } from '../../application/dto/reporte-response.dto';

@ApiTags('reportes')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('reportes')
export class ReportesController {
  constructor(
    private readonly getReportesUseCase: GetReportesUseCase,
  ) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Obtener reportes y estadísticas',
    description: 'Obtiene estadísticas completas del restaurante: ventas, pedidos, facturas y reservas. Puede filtrarse por rango de fechas',
  })
  @ApiQuery({
    name: 'fechaInicio',
    type: String,
    required: false,
    description: 'Fecha de inicio del reporte (formato: YYYY-MM-DD)',
    example: '2024-12-01',
  })
  @ApiQuery({
    name: 'fechaFin',
    type: String,
    required: false,
    description: 'Fecha de fin del reporte (formato: YYYY-MM-DD)',
    example: '2024-12-31',
  })
  @ApiResponse({
    status: 200,
    description: 'Reportes obtenidos exitosamente',
    type: ReporteResponseDto,
  })
  @ApiResponse({ status: 401, description: 'No autorizado' })
  async getReportes(
    @Query('fechaInicio') fechaInicio?: string,
    @Query('fechaFin') fechaFin?: string,
  ): Promise<ReporteResponseDto> {
    return this.getReportesUseCase.execute({ fechaInicio, fechaFin });
  }
}
