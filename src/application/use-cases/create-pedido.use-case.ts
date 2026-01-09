import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseUseCase } from './base.use-case';
import { CreatePedidoDto } from '../dto/create-pedido.dto';
import { PedidoEntity, PedidoStatus } from '../../infrastructure/database/entities/pedido.entity';
import { PedidoItemEntity } from '../../infrastructure/database/entities/pedido-item.entity';
import { MenuItemEntity } from '../../infrastructure/database/entities/menu.entity';

@Injectable()
export class CreatePedidoUseCase extends BaseUseCase<
  CreatePedidoDto & { userId?: number },
  PedidoEntity
> {
  constructor(
    @InjectRepository(PedidoEntity)
    private readonly pedidoRepository: Repository<PedidoEntity>,
    @InjectRepository(MenuItemEntity)
    private readonly menuRepository: Repository<MenuItemEntity>,
  ) {
    super();
  }

  async execute(input: CreatePedidoDto & { userId?: number }): Promise<PedidoEntity> {
    let total = 0;
    const items: PedidoItemEntity[] = [];

    // Validar y calcular total
    for (const itemDto of input.items) {
      const menuItem = await this.menuRepository.findOne({
        where: { id: itemDto.menuItemId },
      });

      if (!menuItem) {
        throw new NotFoundException(`Menu item with ID ${itemDto.menuItemId} not found`);
      }

      if (!menuItem.isAvailable) {
        throw new NotFoundException(`Menu item ${menuItem.name} is not available`);
      }

      const itemTotal = Number(menuItem.price) * itemDto.cantidad;
      total += itemTotal;

      const pedidoItem = new PedidoItemEntity();
      pedidoItem.menuItemId = itemDto.menuItemId;
      pedidoItem.cantidad = itemDto.cantidad;
      pedidoItem.precio = Number(menuItem.price);
      pedidoItem.notas = itemDto.notas;

      items.push(pedidoItem);
    }

    const pedido = this.pedidoRepository.create({
      userId: input.userId,
      mesaId: input.mesaId,
      reservaId: input.reservaId,
      total,
      notas: input.notas,
      status: PedidoStatus.PENDIENTE,
      items,
    });

    return await this.pedidoRepository.save(pedido);
  }
}
