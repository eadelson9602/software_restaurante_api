import { ApiProperty } from '@nestjs/swagger';
import { ReservaStatus } from '../../domain/entities/reserva.entity';

export class ReservaResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 1 })
  userId: number;

  @ApiProperty({ example: '2024-12-25' })
  fecha: Date;

  @ApiProperty({ example: '19:00' })
  hora: string;

  @ApiProperty({ example: 4 })
  numeroPersonas: number;

  @ApiProperty({ enum: ReservaStatus, example: ReservaStatus.PENDIENTE })
  status: ReservaStatus;

  @ApiProperty({ example: 'Mesa cerca de la ventana', required: false })
  notas?: string;

  @ApiProperty({ example: 5, required: false })
  mesaId?: number;

  @ApiProperty({ example: '2024-12-20T10:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2024-12-20T10:00:00.000Z' })
  updatedAt: Date;
}
