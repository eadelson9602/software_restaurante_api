import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseUseCase } from './base.use-case';
import { CreateFacturaDto } from '../dto/create-factura.dto';
import { FacturaEntity, FacturaStatus, MetodoPago } from '../../infrastructure/database/entities/factura.entity';
import { PedidoEntity, PedidoStatus } from '../../infrastructure/database/entities/pedido.entity';

@Injectable()
export class CreateFacturaUseCase extends BaseUseCase<
  CreateFacturaDto,
  FacturaEntity
> {
  constructor(
    @InjectRepository(FacturaEntity)
    private readonly facturaRepository: Repository<FacturaEntity>,
    @InjectRepository(PedidoEntity)
    private readonly pedidoRepository: Repository<PedidoEntity>,
  ) {
    super();
  }

  async execute(input: CreateFacturaDto): Promise<FacturaEntity> {
    const pedido = await this.pedidoRepository.findOne({
      where: { id: input.pedidoId },
      relations: ['items'],
    });

    if (!pedido) {
      throw new NotFoundException('Pedido not found');
    }

    if (pedido.status !== PedidoStatus.ENTREGADO) {
      throw new BadRequestException('Pedido must be delivered before creating invoice');
    }

    // Verificar si ya existe una factura para este pedido
    const existingFactura = await this.facturaRepository.findOne({
      where: { pedidoId: input.pedidoId },
    });

    if (existingFactura) {
      throw new BadRequestException('Invoice already exists for this pedido');
    }

    const subtotal = Number(pedido.total);
    const impuesto = input.impuesto || 0;
    const descuento = input.descuento || 0;
    const impuestoAmount = (subtotal * impuesto) / 100;
    const total = subtotal + impuestoAmount - descuento;

    // Generar número de factura único
    const numeroFactura = `FAC-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    const factura = this.facturaRepository.create({
      pedidoId: input.pedidoId,
      numeroFactura,
      subtotal,
      impuesto,
      descuento,
      total,
      status: input.metodoPago ? FacturaStatus.PAGADA : FacturaStatus.PENDIENTE,
      metodoPago: input.metodoPago,
      fechaPago: input.metodoPago ? new Date() : undefined,
    });

    return await this.facturaRepository.save(factura);
  }
}
