import { ApiProperty } from '@nestjs/swagger';
import { MenuCategory } from '../../domain/entities/menu.entity';

export class MenuItemResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Pasta Carbonara' })
  name: string;

  @ApiProperty({ example: 'Deliciosa pasta con tocino y crema', required: false })
  description?: string;

  @ApiProperty({ example: 15.99 })
  price: number;

  @ApiProperty({ enum: MenuCategory, example: MenuCategory.PLATO_PRINCIPAL })
  category: MenuCategory;

  @ApiProperty({ example: 'https://example.com/image.jpg', required: false })
  imageUrl?: string;

  @ApiProperty({ example: true })
  isAvailable: boolean;

  @ApiProperty({ example: 20, required: false })
  preparationTime?: number;

  @ApiProperty({ example: '2024-12-20T10:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2024-12-20T10:00:00.000Z' })
  updatedAt: Date;
}
