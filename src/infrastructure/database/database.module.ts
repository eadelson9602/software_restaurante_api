import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserEntity } from './entities/user.entity';
import { MenuItemEntity } from './entities/menu.entity';
import { ReservaEntity } from './entities/reserva.entity';
import { PedidoEntity } from './entities/pedido.entity';
import { PedidoItemEntity } from './entities/pedido-item.entity';
import { FacturaEntity } from './entities/factura.entity';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST', 'localhost'),
        port: configService.get<number>('DB_PORT', 5432),
        username: configService.get<string>('DB_USERNAME', 'postgres'),
        password: configService.get<string>('DB_PASSWORD', 'postgres'),
        database: configService.get<string>('DB_DATABASE', 'restaurante_db'),
        entities: [
          UserEntity,
          MenuItemEntity,
          ReservaEntity,
          PedidoEntity,
          PedidoItemEntity,
          FacturaEntity,
        ],
        synchronize: configService.get<boolean>('DB_SYNCHRONIZE', true),
        logging: configService.get<boolean>('DB_LOGGING', false),
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forFeature([
      UserEntity,
      MenuItemEntity,
      ReservaEntity,
      PedidoEntity,
      PedidoItemEntity,
      FacturaEntity,
    ]),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
