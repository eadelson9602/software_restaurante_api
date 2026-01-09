import { BaseEntity } from './base.entity';

export enum ReservaStatus {
  PENDIENTE = 'pendiente',
  CONFIRMADA = 'confirmada',
  EN_CURSO = 'en_curso',
  COMPLETADA = 'completada',
  CANCELADA = 'cancelada',
}

export class Reserva extends BaseEntity {
  userId: number;
  fecha: Date;
  hora: string; // formato HH:mm
  numeroPersonas: number;
  status: ReservaStatus;
  notas?: string;
  mesaId?: number;
}
