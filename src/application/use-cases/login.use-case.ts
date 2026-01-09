import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { BaseUseCase } from './base.use-case';
import { LoginDto } from '../dto/login.dto';
import { UserEntity } from '../../infrastructure/database/entities/user.entity';

@Injectable()
export class LoginUseCase extends BaseUseCase<
  LoginDto,
  { message: string; token: string; user: { id: number; email: string; name: string; role: string } }
> {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly jwtService: JwtService,
  ) {
    super();
  }

  async execute(input: LoginDto): Promise<{ message: string; token: string; user: { id: number; email: string; name: string; role: string } }> {
    const user = await this.userRepository.findOne({
      where: { email: input.email },
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(input.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { email: user.email, sub: user.id, role: user.role };
    const token = this.jwtService.sign(payload);

    return {
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  }
}
