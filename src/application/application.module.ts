import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DatabaseModule } from '../infrastructure/database/database.module';
import { LoginUseCase } from './use-cases/login.use-case';
import { RegisterUseCase } from './use-cases/register.use-case';
import { CreateMenuItemUseCase } from './use-cases/create-menu-item.use-case';
import { GetMenuItemsUseCase } from './use-cases/get-menu-items.use-case';
import { CreateReservaUseCase } from './use-cases/create-reserva.use-case';
import { CreatePedidoUseCase } from './use-cases/create-pedido.use-case';
import { CreateFacturaUseCase } from './use-cases/create-factura.use-case';
import { GetReportesUseCase } from './use-cases/get-reportes.use-case';
import { GetUsersUseCase } from './use-cases/get-users.use-case';

@Module({
  imports: [
    DatabaseModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET', 'your-secret-key'),
        signOptions: {
          expiresIn: configService.get<string>('JWT_EXPIRES_IN', '24h'),
        },
      }),
      inject: [ConfigService],
    }),
  ],
  providers: [
    LoginUseCase,
    RegisterUseCase,
    CreateMenuItemUseCase,
    GetMenuItemsUseCase,
    CreateReservaUseCase,
    CreatePedidoUseCase,
    CreateFacturaUseCase,
    GetReportesUseCase,
    GetUsersUseCase,
  ],
  exports: [
    LoginUseCase,
    RegisterUseCase,
    CreateMenuItemUseCase,
    GetMenuItemsUseCase,
    CreateReservaUseCase,
    CreatePedidoUseCase,
    CreateFacturaUseCase,
    GetReportesUseCase,
    GetUsersUseCase,
  ],
})
export class ApplicationModule {}
