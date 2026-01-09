import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { BaseUseCase } from './base.use-case';
import { RegisterDto } from '../dto/register.dto';
import { UserEntity, UserRole } from '../../infrastructure/database/entities/user.entity';

@Injectable()
export class RegisterUseCase extends BaseUseCase<
  RegisterDto,
  { message: string }
> {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {
    super();
  }

  async execute(input: RegisterDto): Promise<{ message: string }> {
    const existingUser = await this.userRepository.findOne({
      where: { email: input.email },
    });

    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const hashedPassword = await bcrypt.hash(input.password, 10);

    const user = this.userRepository.create({
      email: input.email,
      password: hashedPassword,
      name: input.name,
      role: input.role || UserRole.CLIENTE,
      phone: input.phone,
    });

    await this.userRepository.save(user);

    return { message: 'User registered successfully' };
  }
}
