import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseUseCase } from './base.use-case';
import { MenuItemEntity, MenuCategory } from '../../infrastructure/database/entities/menu.entity';

export interface GetMenuItemsQuery {
  category?: MenuCategory;
  isAvailable?: boolean;
}

@Injectable()
export class GetMenuItemsUseCase extends BaseUseCase<
  GetMenuItemsQuery,
  MenuItemEntity[]
> {
  constructor(
    @InjectRepository(MenuItemEntity)
    private readonly menuRepository: Repository<MenuItemEntity>,
  ) {
    super();
  }

  async execute(query: GetMenuItemsQuery): Promise<MenuItemEntity[]> {
    const queryBuilder = this.menuRepository.createQueryBuilder('menu');

    if (query.category) {
      queryBuilder.andWhere('menu.category = :category', { category: query.category });
    }

    if (query.isAvailable !== undefined) {
      queryBuilder.andWhere('menu.isAvailable = :isAvailable', { isAvailable: query.isAvailable });
    }

    queryBuilder.orderBy('menu.category', 'ASC').addOrderBy('menu.name', 'ASC');

    return await queryBuilder.getMany();
  }
}
