import { BaseEntity } from './base.entity';

export enum PedidoStatus {
  PENDIENTE = 'pendiente',
  CONFIRMADO = 'confirmado',
  EN_PREPARACION = 'en_preparacion',
  LISTO = 'listo',
  ENTREGADO = 'entregado',
  CANCELADO = 'cancelado',
}

export class PedidoItem {
  menuItemId: number;
  cantidad: number;
  precio: number;
  notas?: string;
}

export class Pedido extends BaseEntity {
  userId?: number; // puede ser null si es pedido de mesa
  mesaId?: number;
  items: PedidoItem[];
  status: PedidoStatus;
  total: number;
  notas?: string;
  reservaId?: number;
}
