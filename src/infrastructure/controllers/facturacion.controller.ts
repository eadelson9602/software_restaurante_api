import {
  Controller,
  Post,
  Body,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiBody,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateFacturaUseCase } from '../../application/use-cases/create-factura.use-case';
import { CreateFacturaDto } from '../../application/dto/create-factura.dto';
import { FacturaResponseDto } from '../../application/dto/factura-response.dto';

@ApiTags('facturacion')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('facturacion')
export class FacturacionController {
  constructor(
    private readonly createFacturaUseCase: CreateFacturaUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Crear factura',
    description: 'Genera una factura a partir de un pedido entregado. Calcula automáticamente impuestos y totales',
  })
  @ApiBody({
    type: CreateFacturaDto,
    examples: {
      example1: {
        summary: 'Factura con impuesto y descuento',
        value: {
          pedidoId: 1,
          impuesto: 19,
          descuento: 5,
          metodoPago: 'tarjeta',
        },
      },
      example2: {
        summary: 'Factura simple',
        value: {
          pedidoId: 2,
          impuesto: 19,
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Factura creada exitosamente',
    type: FacturaResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Datos inválidos o pedido no entregado' })
  @ApiResponse({ status: 401, description: 'No autorizado' })
  @ApiResponse({ status: 404, description: 'Pedido no encontrado' })
  async create(@Body() createDto: CreateFacturaDto): Promise<FacturaResponseDto> {
    return this.createFacturaUseCase.execute(createDto);
  }
}
