import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { PedidoEntity } from './pedido.entity';
import { MenuItemEntity } from './menu.entity';

@Entity('pedido_items')
export class PedidoItemEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  pedidoId: number;

  @ManyToOne(() => PedidoEntity, (pedido) => pedido.items, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'pedidoId' })
  pedido: PedidoEntity;

  @Column({ type: 'int' })
  menuItemId: number;

  @ManyToOne(() => MenuItemEntity)
  @JoinColumn({ name: 'menuItemId' })
  menuItem: MenuItemEntity;

  @Column({ type: 'int' })
  cantidad: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precio: number;

  @Column({ type: 'text', nullable: true })
  notas?: string;
}
