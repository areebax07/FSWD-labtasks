import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CartItem } from '../entities/store.entity';
import { CartItemDto } from '../dto/store.dto';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(CartItem)
    private readonly repo: Repository<CartItem>,
  ) {}

  getCart() {
    return this.repo.find();
  }

  async addToCart(item: CartItemDto) {
    const entry = this.repo.create({
      ...item,
      quantity: item.quantity ?? 1,
    });
    await this.repo.save(entry);
    const cart = await this.repo.find();
    return { message: 'Added to cart', cart };
  }
}