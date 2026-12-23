import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/store.entity';
import { UserAuthDto } from '../dto/store.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly repo: Repository<User>,
  ) {}

  async register(body: UserAuthDto) {
    const existing = await this.repo.findOneBy({ email: body.email });
    if (existing) {
      throw new ConflictException('Email already registered');
    }
    const user = this.repo.create(body);
    const saved = await this.repo.save(user);
    return { message: 'Registered successfully', user: saved };
  }

  async login(body: UserAuthDto) {
    const user = await this.repo.findOneBy({
      email: body.email,
      password: body.password,
    });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return { message: 'Login successful', user };
  }
}