import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../entities/store.entity';
import { CreateProductDto } from '../dto/store.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly repo: Repository<Product>,
  ) {}

  findAll() {
    return this.repo.find();
  }

  create(body: CreateProductDto) {
    const item = this.repo.create(body);
    return this.repo.save(item);
  }
}