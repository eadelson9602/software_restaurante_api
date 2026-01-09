import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiBody,
} from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { CreatePedidoUseCase } from "../../application/use-cases/create-pedido.use-case";
import { CreatePedidoDto } from "../../application/dto/create-pedido.dto";
import { PedidoResponseDto } from "../../application/dto/pedido-response.dto";

@ApiTags("pedidos")
@ApiBearerAuth("JWT-auth")
@UseGuards(JwtAuthGuard)
@Controller("pedidos")
export class PedidosController {
  constructor(private readonly createPedidoUseCase: CreatePedidoUseCase) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: "Crear pedido",
    description:
      "Crea un nuevo pedido con múltiples items del menú. El total se calcula automáticamente",
  })
  @ApiBody({
    type: CreatePedidoDto,
    examples: {
      example1: {
        summary: "Pedido con múltiples items",
        value: {
          items: [
            {
              menuItemId: 1,
              cantidad: 2,
              notas: "Sin cebolla",
            },
            {
              menuItemId: 3,
              cantidad: 1,
            },
          ],
          mesaId: 5,
          notas: "Sin gluten",
          reservaId: 1,
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: "Pedido creado exitosamente",
    type: PedidoResponseDto,
  })
  @ApiResponse({ status: 400, description: "Datos inválidos" })
  @ApiResponse({ status: 401, description: "No autorizado" })
  @ApiResponse({
    status: 404,
    description: "Item del menú no encontrado o no disponible",
  })
  async create(
    @Body() createDto: CreatePedidoDto,
    @Request() req
  ): Promise<PedidoResponseDto> {
    return this.createPedidoUseCase.execute({
      ...createDto,
      userId: req.user?.userId,
    });
  }
}
