import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber, IsOptional, IsString, ValidateNested, Min, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';

export class PedidoItemDto {
  @ApiProperty({
    example: 1,
    description: 'ID del item del menú',
    required: true,
  })
  @IsNumber()
  menuItemId: number;

  @ApiProperty({
    example: 2,
    description: 'Cantidad del item',
    minimum: 1,
    required: true,
  })
  @IsNumber()
  @Min(1)
  cantidad: number;

  @ApiProperty({
    example: 'Sin cebolla',
    description: 'Notas especiales para este item',
    required: false,
  })
  @IsString()
  @IsOptional()
  notas?: string;
}

export class CreatePedidoDto {
  @ApiProperty({
    type: [PedidoItemDto],
    description: 'Lista de items del pedido',
    required: true,
  })
  @IsArray()
  @IsNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => PedidoItemDto)
  items: PedidoItemDto[];

  @ApiProperty({
    example: 5,
    description: 'ID de la mesa',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  mesaId?: number;

  @ApiProperty({
    example: 'Sin gluten',
    description: 'Notas generales del pedido',
    required: false,
  })
  @IsString()
  @IsOptional()
  notas?: string;

  @ApiProperty({
    example: 1,
    description: 'ID de la reserva asociada',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  reservaId?: number;
}
