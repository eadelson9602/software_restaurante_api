import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { CreateReservaUseCase } from './create-reserva.use-case';
import { ReservaEntity, ReservaStatus } from '../../infrastructure/database/entities/reserva.entity';
import { UserEntity, UserRole } from '../../infrastructure/database/entities/user.entity';
import { CreateReservaDto } from '../dto/create-reserva.dto';

describe('CreateReservaUseCase', () => {
  let useCase: CreateReservaUseCase;
  let reservaRepository: Repository<ReservaEntity>;
  let userRepository: Repository<UserEntity>;

  const mockReservaRepository = {
    create: jest.fn(),
    save: jest.fn(),
  };

  const mockUserRepository = {
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateReservaUseCase,
        {
          provide: getRepositoryToken(ReservaEntity),
          useValue: mockReservaRepository,
        },
        {
          provide: getRepositoryToken(UserEntity),
          useValue: mockUserRepository,
        },
      ],
    }).compile();

    useCase = module.get<CreateReservaUseCase>(CreateReservaUseCase);
    reservaRepository = module.get<Repository<ReservaEntity>>(
      getRepositoryToken(ReservaEntity),
    );
    userRepository = module.get<Repository<UserEntity>>(getRepositoryToken(UserEntity));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('execute', () => {
    const createReservaDto: CreateReservaDto = {
      fecha: '2024-12-25',
      hora: '20:00',
      numeroPersonas: 4,
      notas: 'Mesa cerca de la ventana',
      mesaId: 5,
    };

    const userId = 1;

    it('debería crear una reserva exitosamente', async () => {
      const mockUser: UserEntity = {
        id: userId,
        email: 'user@example.com',
        password: 'hashedPassword',
        name: 'Test User',
        role: UserRole.CLIENTE,
        phone: '123456789',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const mockReserva: ReservaEntity = {
        id: 1,
        userId: userId,
        user: mockUser,
        fecha: new Date(createReservaDto.fecha),
        hora: createReservaDto.hora,
        numeroPersonas: createReservaDto.numeroPersonas,
        notas: createReservaDto.notas,
        mesaId: createReservaDto.mesaId,
        status: ReservaStatus.PENDIENTE,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockUserRepository.findOne.mockResolvedValue(mockUser);
      mockReservaRepository.create.mockReturnValue(mockReserva);
      mockReservaRepository.save.mockResolvedValue(mockReserva);

      const result = await useCase.execute({ ...createReservaDto, userId });

      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { id: userId },
      });
      expect(mockReservaRepository.create).toHaveBeenCalledWith({
        userId: userId,
        fecha: expect.any(Date),
        hora: createReservaDto.hora,
        numeroPersonas: createReservaDto.numeroPersonas,
        notas: createReservaDto.notas,
        mesaId: createReservaDto.mesaId,
        status: ReservaStatus.PENDIENTE,
      });
      expect(mockReservaRepository.save).toHaveBeenCalled();
      expect(result).toEqual(mockReserva);
      expect(result.status).toBe(ReservaStatus.PENDIENTE);
    });

    it('debería lanzar NotFoundException si el usuario no existe', async () => {
      mockUserRepository.findOne.mockResolvedValue(null);

      await expect(useCase.execute({ ...createReservaDto, userId })).rejects.toThrow(
        NotFoundException,
      );
      await expect(useCase.execute({ ...createReservaDto, userId })).rejects.toThrow(
        'User not found',
      );
      expect(mockReservaRepository.create).not.toHaveBeenCalled();
      expect(mockReservaRepository.save).not.toHaveBeenCalled();
    });

    it('debería convertir la fecha string a Date correctamente', async () => {
      const mockUser: UserEntity = {
        id: userId,
        email: 'user@example.com',
        password: 'hashedPassword',
        name: 'Test User',
        role: UserRole.CLIENTE,
        phone: '123456789',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const mockReserva: ReservaEntity = {
        id: 1,
        userId: userId,
        user: mockUser,
        fecha: new Date(createReservaDto.fecha),
        hora: createReservaDto.hora,
        numeroPersonas: createReservaDto.numeroPersonas,
        notas: createReservaDto.notas,
        mesaId: createReservaDto.mesaId,
        status: ReservaStatus.PENDIENTE,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockUserRepository.findOne.mockResolvedValue(mockUser);
      mockReservaRepository.create.mockReturnValue(mockReserva);
      mockReservaRepository.save.mockResolvedValue(mockReserva);

      await useCase.execute({ ...createReservaDto, userId });

      const createCall = mockReservaRepository.create.mock.calls[0][0];
      expect(createCall.fecha).toBeInstanceOf(Date);
      expect(createCall.fecha.toISOString().split('T')[0]).toBe(createReservaDto.fecha);
    });
  });
});
