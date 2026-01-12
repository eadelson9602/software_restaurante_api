import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConflictException } from '@nestjs/common';
import { RegisterUseCase } from './register.use-case';
import { UserEntity, UserRole } from '../../infrastructure/database/entities/user.entity';
import { RegisterDto } from '../dto/register.dto';
import * as bcrypt from 'bcrypt';

describe('RegisterUseCase', () => {
  let useCase: RegisterUseCase;
  let userRepository: Repository<UserEntity>;

  const mockUserRepository = {
    findOne: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RegisterUseCase,
        {
          provide: getRepositoryToken(UserEntity),
          useValue: mockUserRepository,
        },
      ],
    }).compile();

    useCase = module.get<RegisterUseCase>(RegisterUseCase);
    userRepository = module.get<Repository<UserEntity>>(getRepositoryToken(UserEntity));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('execute', () => {
    const registerDto: RegisterDto = {
      email: 'newuser@example.com',
      password: 'password123',
      name: 'New User',
      phone: '123456789',
      role: UserRole.CLIENTE,
    };

    it('debería registrar un nuevo usuario exitosamente', async () => {
      mockUserRepository.findOne.mockResolvedValue(null);
      const mockSavedUser: UserEntity = {
        id: 1,
        email: registerDto.email,
        password: 'hashedPassword',
        name: registerDto.name,
        role: registerDto.role || UserRole.CLIENTE,
        phone: registerDto.phone,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockUserRepository.create.mockReturnValue(mockSavedUser);
      mockUserRepository.save.mockResolvedValue(mockSavedUser);

      const result = await useCase.execute(registerDto);

      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { email: registerDto.email },
      });
      expect(mockUserRepository.create).toHaveBeenCalled();
      expect(mockUserRepository.save).toHaveBeenCalled();
      expect(result).toEqual({ message: 'User registered successfully' });
    });

    it('debería usar el rol CLIENTE por defecto si no se especifica', async () => {
      const registerDtoWithoutRole: RegisterDto = {
        email: 'newuser@example.com',
        password: 'password123',
        name: 'New User',
        phone: '123456789',
      };

      mockUserRepository.findOne.mockResolvedValue(null);
      const mockSavedUser: UserEntity = {
        id: 1,
        email: registerDtoWithoutRole.email,
        password: 'hashedPassword',
        name: registerDtoWithoutRole.name,
        role: UserRole.CLIENTE,
        phone: registerDtoWithoutRole.phone,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockUserRepository.create.mockReturnValue(mockSavedUser);
      mockUserRepository.save.mockResolvedValue(mockSavedUser);

      await useCase.execute(registerDtoWithoutRole);

      expect(mockUserRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          role: UserRole.CLIENTE,
        }),
      );
    });

    it('debería lanzar ConflictException si el usuario ya existe', async () => {
      const existingUser: UserEntity = {
        id: 1,
        email: registerDto.email,
        password: 'hashedPassword',
        name: 'Existing User',
        role: UserRole.CLIENTE,
        phone: '123456789',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockUserRepository.findOne.mockResolvedValue(existingUser);

      await expect(useCase.execute(registerDto)).rejects.toThrow(ConflictException);
      await expect(useCase.execute(registerDto)).rejects.toThrow('User already exists');
      expect(mockUserRepository.create).not.toHaveBeenCalled();
      expect(mockUserRepository.save).not.toHaveBeenCalled();
    });

    it('debería hashear la contraseña antes de guardar', async () => {
      mockUserRepository.findOne.mockResolvedValue(null);
      const mockSavedUser: UserEntity = {
        id: 1,
        email: registerDto.email,
        password: 'hashedPassword',
        name: registerDto.name,
        role: registerDto.role || UserRole.CLIENTE,
        phone: registerDto.phone,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockUserRepository.create.mockReturnValue(mockSavedUser);
      mockUserRepository.save.mockResolvedValue(mockSavedUser);

      await useCase.execute(registerDto);

      const createCall = mockUserRepository.create.mock.calls[0][0];
      expect(createCall.password).not.toBe(registerDto.password);
      expect(createCall.password).toBeDefined();
    });
  });
});
