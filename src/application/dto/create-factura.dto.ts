import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsEnum, IsOptional, Min } from 'class-validator';
import { MetodoPago } from '../../domain/entities/factura.entity';

export class CreateFacturaDto {
  @ApiProperty({
    example: 1,
    description: 'ID del pedido a facturar',
    required: true,
  })
  @IsNumber()
  pedidoId: number;

  @ApiProperty({
    example: 19,
    description: 'Porcentaje de impuesto (ej: 19 para 19%)',
    default: 0,
    minimum: 0,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  @Min(0)
  impuesto?: number;

  @ApiProperty({
    example: 5,
    description: 'Descuento en monto fijo',
    minimum: 0,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  @Min(0)
  descuento?: number;

  @ApiProperty({
    enum: MetodoPago,
    example: MetodoPago.TARJETA,
    description: 'Método de pago utilizado',
    required: false,
  })
  @IsEnum(MetodoPago)
  @IsOptional()
  metodoPago?: MetodoPago;
}
