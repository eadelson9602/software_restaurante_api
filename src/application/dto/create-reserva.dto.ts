import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsString, IsNumber, IsOptional, Min, IsNotEmpty } from 'class-validator';

export class CreateReservaDto {
  @ApiProperty({
    example: '2024-12-25',
    description: 'Fecha de la reserva (formato: YYYY-MM-DD)',
    required: true,
  })
  @IsDateString()
  fecha: string;

  @ApiProperty({
    example: '19:00',
    description: 'Hora de la reserva (formato: HH:mm)',
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  hora: string;

  @ApiProperty({
    example: 4,
    description: 'Número de personas',
    minimum: 1,
    required: true,
  })
  @IsNumber()
  @Min(1)
  numeroPersonas: number;

  @ApiProperty({
    example: 'Mesa cerca de la ventana',
    description: 'Notas adicionales sobre la reserva',
    required: false,
  })
  @IsString()
  @IsOptional()
  notas?: string;

  @ApiProperty({
    example: 5,
    description: 'ID de la mesa asignada',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  mesaId?: number;
}
