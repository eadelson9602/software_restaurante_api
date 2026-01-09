import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseUseCase } from './base.use-case';
import { CreateMenuItemDto } from '../dto/create-menu-item.dto';
import { MenuItemEntity } from '../../infrastructure/database/entities/menu.entity';

@Injectable()
export class CreateMenuItemUseCase extends BaseUseCase<
  CreateMenuItemDto,
  MenuItemEntity
> {
  constructor(
    @InjectRepository(MenuItemEntity)
    private readonly menuRepository: Repository<MenuItemEntity>,
  ) {
    super();
  }

  async execute(input: CreateMenuItemDto): Promise<MenuItemEntity> {
    const menuItem = this.menuRepository.create({
      name: input.name,
      description: input.description,
      price: input.price,
      category: input.category,
      imageUrl: input.imageUrl,
      isAvailable: input.isAvailable ?? true,
      preparationTime: input.preparationTime,
    });

    return await this.menuRepository.save(menuItem);
  }
}
