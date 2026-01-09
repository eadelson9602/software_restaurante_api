import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { PedidoEntity } from './pedido.entity';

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

@Entity('facturas')
export class FacturaEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  pedidoId: number;

  @ManyToOne(() => PedidoEntity)
  @JoinColumn({ name: 'pedidoId' })
  pedido: PedidoEntity;

  @Column({ type: 'varchar', length: 50, unique: true })
  numeroFactura: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  subtotal: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  impuesto: number; // porcentaje

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  descuento?: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  total: number;

  @Column({
    type: 'enum',
    enum: FacturaStatus,
    default: FacturaStatus.PENDIENTE,
  })
  status: FacturaStatus;

  @Column({
    type: 'enum',
    enum: MetodoPago,
    nullable: true,
  })
  metodoPago?: MetodoPago;

  @Column({ type: 'timestamp', nullable: true })
  fechaPago?: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
