import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { UserEntity } from './user.entity';
import { PedidoItemEntity } from './pedido-item.entity';

export enum PedidoStatus {
  PENDIENTE = 'pendiente',
  CONFIRMADO = 'confirmado',
  EN_PREPARACION = 'en_preparacion',
  LISTO = 'listo',
  ENTREGADO = 'entregado',
  CANCELADO = 'cancelado',
}

@Entity('pedidos')
export class PedidoEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', nullable: true })
  userId?: number;

  @ManyToOne(() => UserEntity, { nullable: true })
  @JoinColumn({ name: 'userId' })
  user?: UserEntity;

  @Column({ type: 'int', nullable: true })
  mesaId?: number;

  @OneToMany(() => PedidoItemEntity, (item) => item.pedido, { cascade: true })
  items: PedidoItemEntity[];

  @Column({
    type: 'enum',
    enum: PedidoStatus,
    default: PedidoStatus.PENDIENTE,
  })
  status: PedidoStatus;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  total: number;

  @Column({ type: 'text', nullable: true })
  notas?: string;

  @Column({ type: 'int', nullable: true })
  reservaId?: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
