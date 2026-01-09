import { BaseEntity } from './base.entity';

export enum MenuCategory {
  ENTRADA = 'entrada',
  PLATO_PRINCIPAL = 'plato_principal',
  POSTRE = 'postre',
  BEBIDA = 'bebida',
  COMBO = 'combo',
}

export class MenuItem extends BaseEntity {
  name: string;
  description?: string;
  price: number;
  category: MenuCategory;
  imageUrl?: string;
  isAvailable: boolean;
  preparationTime?: number; // en minutos
}
