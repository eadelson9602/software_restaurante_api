import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMenuItemUseCase } from './create-menu-item.use-case';
import { MenuItemEntity, MenuCategory } from '../../infrastructure/database/entities/menu.entity';
import { CreateMenuItemDto } from '../dto/create-menu-item.dto';

describe('CreateMenuItemUseCase', () => {
  let useCase: CreateMenuItemUseCase;
  let menuRepository: Repository<MenuItemEntity>;

  const mockMenuRepository = {
    create: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateMenuItemUseCase,
        {
          provide: getRepositoryToken(MenuItemEntity),
          useValue: mockMenuRepository,
        },
      ],
    }).compile();

    useCase = module.get<CreateMenuItemUseCase>(CreateMenuItemUseCase);
    menuRepository = module.get<Repository<MenuItemEntity>>(
      getRepositoryToken(MenuItemEntity),
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('execute', () => {
    const createMenuItemDto: CreateMenuItemDto = {
      name: 'Pizza Margherita',
      description: 'Pizza clásica con tomate, mozzarella y albahaca',
      price: 15.99,
      category: MenuCategory.PLATO_PRINCIPAL,
      imageUrl: 'https://example.com/pizza.jpg',
      isAvailable: true,
      preparationTime: 20,
    };

    it('debería crear un item de menú exitosamente', async () => {
      const mockMenuItem: MenuItemEntity = {
        id: 1,
        name: createMenuItemDto.name,
        description: createMenuItemDto.description,
        price: createMenuItemDto.price,
        category: createMenuItemDto.category,
        imageUrl: createMenuItemDto.imageUrl,
        isAvailable: createMenuItemDto.isAvailable ?? true,
        preparationTime: createMenuItemDto.preparationTime,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockMenuRepository.create.mockReturnValue(mockMenuItem);
      mockMenuRepository.save.mockResolvedValue(mockMenuItem);

      const result = await useCase.execute(createMenuItemDto);

      expect(mockMenuRepository.create).toHaveBeenCalledWith({
        name: createMenuItemDto.name,
        description: createMenuItemDto.description,
        price: createMenuItemDto.price,
        category: createMenuItemDto.category,
        imageUrl: createMenuItemDto.imageUrl,
        isAvailable: createMenuItemDto.isAvailable,
        preparationTime: createMenuItemDto.preparationTime,
      });
      expect(mockMenuRepository.save).toHaveBeenCalledWith(mockMenuItem);
      expect(result).toEqual(mockMenuItem);
    });

    it('debería usar isAvailable=true por defecto si no se especifica', async () => {
      const dtoWithoutAvailability: CreateMenuItemDto = {
        name: 'Pizza Margherita',
        description: 'Pizza clásica',
        price: 15.99,
        category: MenuCategory.PLATO_PRINCIPAL,
      };

      const mockMenuItem: MenuItemEntity = {
        id: 1,
        ...dtoWithoutAvailability,
        isAvailable: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockMenuRepository.create.mockReturnValue(mockMenuItem);
      mockMenuRepository.save.mockResolvedValue(mockMenuItem);

      await useCase.execute(dtoWithoutAvailability);

      expect(mockMenuRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          isAvailable: true,
        }),
      );
    });

    it('debería crear un item de menú con todos los campos opcionales', async () => {
      const minimalDto: CreateMenuItemDto = {
        name: 'Pizza Simple',
        description: 'Pizza básica',
        price: 10.0,
        category: MenuCategory.PLATO_PRINCIPAL,
      };

      const mockMenuItem: MenuItemEntity = {
        id: 1,
        name: minimalDto.name,
        description: minimalDto.description,
        price: minimalDto.price,
        category: minimalDto.category,
        isAvailable: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockMenuRepository.create.mockReturnValue(mockMenuItem);
      mockMenuRepository.save.mockResolvedValue(mockMenuItem);

      const result = await useCase.execute(minimalDto);

      expect(result).toBeDefined();
      expect(result.name).toBe(minimalDto.name);
      expect(result.price).toBe(minimalDto.price);
    });
  });
});
