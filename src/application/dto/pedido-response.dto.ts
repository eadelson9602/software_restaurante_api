import { ApiProperty } from '@nestjs/swagger';
import { PedidoStatus } from '../../domain/entities/pedido.entity';

export class PedidoItemResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 1 })
  menuItemId: number;

  @ApiProperty({ example: 2 })
  cantidad: number;

  @ApiProperty({ example: 15.99 })
  precio: number;

  @ApiProperty({ example: 'Sin cebolla', required: false })
  notas?: string;
}

export class PedidoResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 1, required: false })
  userId?: number;

  @ApiProperty({ example: 5, required: false })
  mesaId?: number;

  @ApiProperty({ type: [PedidoItemResponseDto] })
  items: PedidoItemResponseDto[];

  @ApiProperty({ enum: PedidoStatus, example: PedidoStatus.PENDIENTE })
  status: PedidoStatus;

  @ApiProperty({ example: 31.98 })
  total: number;

  @ApiProperty({ example: 'Sin gluten', required: false })
  notas?: string;

  @ApiProperty({ example: 1, required: false })
  reservaId?: number;

  @ApiProperty({ example: '2024-12-20T10:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2024-12-20T10:00:00.000Z' })
  updatedAt: Date;
}
