import { Module } from '@nestjs/common';
import { ApplicationModule } from '../application/application.module';
import { AuthModule } from './auth/auth.module';
import { AuthController } from './controllers/auth.controller';
import { MenusController } from './controllers/menus.controller';
import { ReservasController } from './controllers/reservas.controller';
import { PedidosController } from './controllers/pedidos.controller';
import { FacturacionController } from './controllers/facturacion.controller';
import { ReportesController } from './controllers/reportes.controller';

@Module({
  imports: [ApplicationModule, AuthModule],
  controllers: [
    AuthController,
    MenusController,
    ReservasController,
    PedidosController,
    FacturacionController,
    ReportesController,
  ],
})
export class InfrastructureModule {}
