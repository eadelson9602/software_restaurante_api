import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseUseCase } from './base.use-case';
import { CreateReservaDto } from '../dto/create-reserva.dto';
import { ReservaEntity, ReservaStatus } from '../../infrastructure/database/entities/reserva.entity';
import { UserEntity } from '../../infrastructure/database/entities/user.entity';

@Injectable()
export class CreateReservaUseCase extends BaseUseCase<
  CreateReservaDto & { userId: number },
  ReservaEntity
> {
  constructor(
    @InjectRepository(ReservaEntity)
    private readonly reservaRepository: Repository<ReservaEntity>,
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {
    super();
  }

  async execute(input: CreateReservaDto & { userId: number }): Promise<ReservaEntity> {
    const user = await this.userRepository.findOne({ where: { id: input.userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const reserva = this.reservaRepository.create({
      userId: input.userId,
      fecha: new Date(input.fecha),
      hora: input.hora,
      numeroPersonas: input.numeroPersonas,
      notas: input.notas,
      mesaId: input.mesaId,
      status: ReservaStatus.PENDIENTE,
    });

    return await this.reservaRepository.save(reserva);
  }
}
