import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiBody,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateReservaUseCase } from '../../application/use-cases/create-reserva.use-case';
import { CreateReservaDto } from '../../application/dto/create-reserva.dto';
import { ReservaResponseDto } from '../../application/dto/reserva-response.dto';

@ApiTags('reservas')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('reservas')
export class ReservasController {
  constructor(
    private readonly createReservaUseCase: CreateReservaUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Crear reserva',
    description: 'Crea una nueva reserva de mesa. El usuario se obtiene automáticamente del token JWT',
  })
  @ApiBody({
    type: CreateReservaDto,
    examples: {
      example1: {
        summary: 'Reserva para 4 personas',
        value: {
          fecha: '2024-12-25',
          hora: '19:00',
          numeroPersonas: 4,
          notas: 'Mesa cerca de la ventana',
          mesaId: 5,
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Reserva creada exitosamente',
    type: ReservaResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autorizado' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  async create(
    @Body() createDto: CreateReservaDto,
    @Request() req,
  ): Promise<ReservaResponseDto> {
    return this.createReservaUseCase.execute({
      ...createDto,
      userId: req.user.userId,
    });
  }
}
