import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber, IsEnum, IsOptional, IsBoolean, Min } from 'class-validator';
import { MenuCategory } from '../../domain/entities/menu.entity';

export class CreateMenuItemDto {
  @ApiProperty({
    example: 'Pasta Carbonara',
    description: 'Nombre del item del menú',
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'Deliciosa pasta con tocino y crema',
    description: 'Descripción del item',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    example: 15.99,
    description: 'Precio del item',
    minimum: 0,
    required: true,
  })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({
    enum: MenuCategory,
    example: MenuCategory.PLATO_PRINCIPAL,
    description: 'Categoría del item',
    required: true,
  })
  @IsEnum(MenuCategory)
  category: MenuCategory;

  @ApiProperty({
    example: 'https://example.com/image.jpg',
    description: 'URL de la imagen del item',
    required: false,
  })
  @IsString()
  @IsOptional()
  imageUrl?: string;

  @ApiProperty({
    example: true,
    description: 'Indica si el item está disponible',
    default: true,
    required: false,
  })
  @IsBoolean()
  @IsOptional()
  isAvailable?: boolean;

  @ApiProperty({
    example: 20,
    description: 'Tiempo de preparación en minutos',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  preparationTime?: number;
}
