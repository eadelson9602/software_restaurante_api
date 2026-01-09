import { ApiProperty } from '@nestjs/swagger';
import { FacturaStatus, MetodoPago } from '../../domain/entities/factura.entity';

export class FacturaResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 1 })
  pedidoId: number;

  @ApiProperty({ example: 'FAC-1703123456789-ABC123XYZ' })
  numeroFactura: string;

  @ApiProperty({ example: 31.98 })
  subtotal: number;

  @ApiProperty({ example: 19, description: 'Porcentaje de impuesto' })
  impuesto: number;

  @ApiProperty({ example: 5, required: false })
  descuento?: number;

  @ApiProperty({ example: 33.06 })
  total: number;

  @ApiProperty({ enum: FacturaStatus, example: FacturaStatus.PAGADA })
  status: FacturaStatus;

  @ApiProperty({ enum: MetodoPago, example: MetodoPago.TARJETA, required: false })
  metodoPago?: MetodoPago;

  @ApiProperty({ example: '2024-12-20T10:00:00.000Z', required: false })
  fechaPago?: Date;

  @ApiProperty({ example: '2024-12-20T10:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2024-12-20T10:00:00.000Z' })
  updatedAt: Date;
}
