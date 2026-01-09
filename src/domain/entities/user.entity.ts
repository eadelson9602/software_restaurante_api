import { BaseEntity } from './base.entity';

export enum UserRole {
  ADMIN = 'admin',
  MESERO = 'mesero',
  COCINERO = 'cocinero',
  CAJERO = 'cajero',
  CLIENTE = 'cliente',
}

export class User extends BaseEntity {
  email: string;
  password: string;
  name: string;
  role: UserRole;
  phone?: string;
  isActive: boolean;
}
