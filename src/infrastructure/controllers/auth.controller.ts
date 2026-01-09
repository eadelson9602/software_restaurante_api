import { Controller, Post, Get, Body, HttpCode, HttpStatus, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiBearerAuth } from '@nestjs/swagger';
import { LoginUseCase } from '../../application/use-cases/login.use-case';
import { RegisterUseCase } from '../../application/use-cases/register.use-case';
import { GetUsersUseCase } from '../../application/use-cases/get-users.use-case';
import { LoginDto } from '../../application/dto/login.dto';
import { RegisterDto } from '../../application/dto/register.dto';
import { LoginResponseDto } from '../../application/dto/login-response.dto';
import { RegisterResponseDto } from '../../application/dto/register-response.dto';
import { UserResponseDto } from '../../application/dto/user-response.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly registerUseCase: RegisterUseCase,
    private readonly getUsersUseCase: GetUsersUseCase,
  ) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Iniciar sesión',
    description: 'Autentica un usuario y retorna un token JWT junto con la información del usuario',
  })
  @ApiBody({
    type: LoginDto,
    examples: {
      example1: {
        summary: 'Login de cliente',
        value: {
          email: 'cliente@example.com',
          password: 'Password123!',
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Login exitoso',
    type: LoginResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Credenciales inválidas' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  async login(@Body() loginDto: LoginDto): Promise<LoginResponseDto> {
    return this.loginUseCase.execute(loginDto);
  }

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Registrar nuevo usuario',
    description: 'Crea una nueva cuenta de usuario. El rol por defecto es "cliente" si no se especifica.',
  })
  @ApiBody({
    type: RegisterDto,
    examples: {
      example1: {
        summary: 'Registro de cliente',
        value: {
          email: 'cliente@example.com',
          password: 'Password123!',
          name: 'Juan Pérez',
          phone: '+1234567890',
        },
      },
      example2: {
        summary: 'Registro de mesero',
        value: {
          email: 'mesero@example.com',
          password: 'Password123!',
          name: 'María García',
          role: 'mesero',
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Usuario registrado exitosamente',
    type: RegisterResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 409, description: 'El usuario ya existe' })
  async register(@Body() registerDto: RegisterDto): Promise<RegisterResponseDto> {
    return this.registerUseCase.execute(registerDto);
  }

  @Get('users')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Obtener lista de usuarios',
    description: 'Retorna la lista de todos los usuarios registrados en el sistema. Requiere autenticación JWT.',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de usuarios obtenida exitosamente',
    type: [UserResponseDto],
  })
  @ApiResponse({ status: 401, description: 'No autorizado' })
  async getUsers(): Promise<UserResponseDto[]> {
    return this.getUsersUseCase.execute();
  }
}
