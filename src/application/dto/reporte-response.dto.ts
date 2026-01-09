import { ApiProperty } from '@nestjs/swagger';
import { PedidoStatus } from '../../domain/entities/pedido.entity';

export class VentasReporteDto {
  @ApiProperty({ example: 1500.50 })
  total: number;

  @ApiProperty({ example: 45 })
  cantidad: number;

  @ApiProperty({ example: 33.34 })
  promedio: number;
}

export class PedidosReporteDto {
  @ApiProperty({ example: 120 })
  total: number;

  @ApiProperty({
    example: {
      pendiente: 10,
      confirmado: 20,
      en_preparacion: 15,
      listo: 5,
      entregado: 60,
      cancelado: 10,
    },
  })
  porEstado: Record<PedidoStatus, number>;
}

export class FacturasReporteDto {
  @ApiProperty({ example: 100 })
  total: number;

  @ApiProperty({ example: 85 })
  pagadas: number;

  @ApiProperty({ example: 15 })
  pendientes: number;
}

export class ReservasReporteDto {
  @ApiProperty({ example: 50 })
  total: number;

  @ApiProperty({ example: 35 })
  confirmadas: number;

  @ApiProperty({ example: 5 })
  canceladas: number;
}

export class ReporteResponseDto {
  @ApiProperty({ type: VentasReporteDto })
  ventas: VentasReporteDto;

  @ApiProperty({ type: PedidosReporteDto })
  pedidos: PedidosReporteDto;

  @ApiProperty({ type: FacturasReporteDto })
  facturas: FacturasReporteDto;

  @ApiProperty({ type: ReservasReporteDto })
  reservas: ReservasReporteDto;
}
