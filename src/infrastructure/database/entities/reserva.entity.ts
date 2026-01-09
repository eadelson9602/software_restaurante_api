import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { UserEntity } from './user.entity';

export enum ReservaStatus {
  PENDIENTE = 'pendiente',
  CONFIRMADA = 'confirmada',
  EN_CURSO = 'en_curso',
  COMPLETADA = 'completada',
  CANCELADA = 'cancelada',
}

@Entity('reservas')
export class ReservaEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  userId: number;

  @ManyToOne(() => UserEntity)
  @JoinColumn({ name: 'userId' })
  user: UserEntity;

  @Column({ type: 'date' })
  fecha: Date;

  @Column({ type: 'varchar', length: 5 }) // formato HH:mm
  hora: string;

  @Column({ type: 'int' })
  numeroPersonas: number;

  @Column({
    type: 'enum',
    enum: ReservaStatus,
    default: ReservaStatus.PENDIENTE,
  })
  status: ReservaStatus;

  @Column({ type: 'text', nullable: true })
  notas?: string;

  @Column({ type: 'int', nullable: true })
  mesaId?: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
