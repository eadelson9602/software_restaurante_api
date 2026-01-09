import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseUseCase } from './base.use-case';
import { PedidoEntity, PedidoStatus } from '../../infrastructure/database/entities/pedido.entity';
import { FacturaEntity, FacturaStatus } from '../../infrastructure/database/entities/factura.entity';
import { ReservaEntity, ReservaStatus } from '../../infrastructure/database/entities/reserva.entity';

export interface ReporteQuery {
  fechaInicio?: string;
  fechaFin?: string;
}

export interface ReporteResponse {
  ventas: {
    total: number;
    cantidad: number;
    promedio: number;
  };
  pedidos: {
    total: number;
    porEstado: Record<PedidoStatus, number>;
  };
  facturas: {
    total: number;
    pagadas: number;
    pendientes: number;
  };
  reservas: {
    total: number;
    confirmadas: number;
    canceladas: number;
  };
}

@Injectable()
export class GetReportesUseCase extends BaseUseCase<
  ReporteQuery,
  ReporteResponse
> {
  constructor(
    @InjectRepository(PedidoEntity)
    private readonly pedidoRepository: Repository<PedidoEntity>,
    @InjectRepository(FacturaEntity)
    private readonly facturaRepository: Repository<FacturaEntity>,
    @InjectRepository(ReservaEntity)
    private readonly reservaRepository: Repository<ReservaEntity>,
  ) {
    super();
  }

  async execute(query: ReporteQuery): Promise<ReporteResponse> {
    const fechaInicio = query.fechaInicio ? new Date(query.fechaInicio) : undefined;
    const fechaFin = query.fechaFin ? new Date(query.fechaFin) : undefined;

    // Pedidos
    const pedidosQuery = this.pedidoRepository.createQueryBuilder('pedido');
    if (fechaInicio) {
      pedidosQuery.andWhere('pedido.createdAt >= :fechaInicio', { fechaInicio });
    }
    if (fechaFin) {
      pedidosQuery.andWhere('pedido.createdAt <= :fechaFin', { fechaFin });
    }
    const pedidos = await pedidosQuery.getMany();

    // Facturas
    const facturasQuery = this.facturaRepository.createQueryBuilder('factura');
    if (fechaInicio) {
      facturasQuery.andWhere('factura.createdAt >= :fechaInicio', { fechaInicio });
    }
    if (fechaFin) {
      facturasQuery.andWhere('factura.createdAt <= :fechaFin', { fechaFin });
    }
    const facturas = await facturasQuery.getMany();

    // Reservas
    const reservasQuery = this.reservaRepository.createQueryBuilder('reserva');
    if (fechaInicio) {
      reservasQuery.andWhere('reserva.createdAt >= :fechaInicio', { fechaInicio });
    }
    if (fechaFin) {
      reservasQuery.andWhere('reserva.createdAt <= :fechaFin', { fechaFin });
    }
    const reservas = await reservasQuery.getMany();

    // Calcular estadísticas
    const totalVentas = facturas
      .filter(f => f.status === FacturaStatus.PAGADA)
      .reduce((sum, f) => sum + Number(f.total), 0);

    const pedidosPorEstado = pedidos.reduce((acc, pedido) => {
      acc[pedido.status] = (acc[pedido.status] || 0) + 1;
      return acc;
    }, {} as Record<PedidoStatus, number>);

    return {
      ventas: {
        total: totalVentas,
        cantidad: facturas.filter(f => f.status === FacturaStatus.PAGADA).length,
        promedio: facturas.filter(f => f.status === FacturaStatus.PAGADA).length > 0
          ? totalVentas / facturas.filter(f => f.status === FacturaStatus.PAGADA).length
          : 0,
      },
      pedidos: {
        total: pedidos.length,
        porEstado: pedidosPorEstado,
      },
      facturas: {
        total: facturas.length,
        pagadas: facturas.filter(f => f.status === FacturaStatus.PAGADA).length,
        pendientes: facturas.filter(f => f.status === FacturaStatus.PENDIENTE).length,
      },
      reservas: {
        total: reservas.length,
        confirmadas: reservas.filter(r => r.status === ReservaStatus.CONFIRMADA).length,
        canceladas: reservas.filter(r => r.status === ReservaStatus.CANCELADA).length,
      },
    };
  }
}
