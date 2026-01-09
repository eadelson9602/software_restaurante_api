import { BaseEntity } from './base.entity';

export enum FacturaStatus {
  PENDIENTE = 'pendiente',
  PAGADA = 'pagada',
  CANCELADA = 'cancelada',
}

export enum MetodoPago {
  EFECTIVO = 'efectivo',
  TARJETA = 'tarjeta',
  TRANSFERENCIA = 'transferencia',
}

export class Factura extends BaseEntity {
  pedidoId: number;
  numeroFactura: string;
  subtotal: number;
  impuesto: number; // porcentaje
  descuento?: number;
  total: number;
  status: FacturaStatus;
  metodoPago?: MetodoPago;
  fechaPago?: Date;
}
