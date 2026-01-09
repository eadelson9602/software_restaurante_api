import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
  ApiBody,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateMenuItemUseCase } from '../../application/use-cases/create-menu-item.use-case';
import { GetMenuItemsUseCase } from '../../application/use-cases/get-menu-items.use-case';
import { CreateMenuItemDto } from '../../application/dto/create-menu-item.dto';
import { MenuItemResponseDto } from '../../application/dto/menu-item-response.dto';
import { MenuCategory } from '../../domain/entities/menu.entity';

@ApiTags('menus')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('menus')
export class MenusController {
  constructor(
    private readonly createMenuItemUseCase: CreateMenuItemUseCase,
    private readonly getMenuItemsUseCase: GetMenuItemsUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Crear item de menú',
    description: 'Crea un nuevo item en el menú del restaurante',
  })
  @ApiBody({
    type: CreateMenuItemDto,
    examples: {
      example1: {
        summary: 'Plato principal',
        value: {
          name: 'Pasta Carbonara',
          description: 'Deliciosa pasta con tocino y crema',
          price: 15.99,
          category: 'plato_principal',
          imageUrl: 'https://example.com/pasta.jpg',
          isAvailable: true,
          preparationTime: 20,
        },
      },
      example2: {
        summary: 'Bebida',
        value: {
          name: 'Coca Cola',
          price: 2.50,
          category: 'bebida',
          isAvailable: true,
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Item creado exitosamente',
    type: MenuItemResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autorizado' })
  async create(@Body() createDto: CreateMenuItemDto): Promise<MenuItemResponseDto> {
    return this.createMenuItemUseCase.execute(createDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Obtener items del menú',
    description: 'Obtiene la lista de items del menú con filtros opcionales por categoría y disponibilidad',
  })
  @ApiQuery({
    name: 'category',
    enum: MenuCategory,
    required: false,
    description: 'Filtrar por categoría',
    example: MenuCategory.PLATO_PRINCIPAL,
  })
  @ApiQuery({
    name: 'isAvailable',
    type: Boolean,
    required: false,
    description: 'Filtrar por disponibilidad',
    example: true,
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de items del menú',
    type: [MenuItemResponseDto],
  })
  @ApiResponse({ status: 401, description: 'No autorizado' })
  async findAll(
    @Query('category') category?: MenuCategory,
    @Query('isAvailable') isAvailable?: string,
  ): Promise<MenuItemResponseDto[]> {
    return this.getMenuItemsUseCase.execute({
      category,
      isAvailable: isAvailable === 'true' ? true : isAvailable === 'false' ? false : undefined,
    });
  }
}
