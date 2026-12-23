import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, CartItem } from '../entities/store.entity';
import { CheckoutDto } from '../dto/store.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
    @InjectRepository(CartItem)
    private readonly cartRepo: Repository<CartItem>,
  ) {}

  findAll() {
    return this.orderRepo.find();
  }

  async checkout(body: CheckoutDto) {
    const items = await this.cartRepo.find();
    const order = this.orderRepo.create({
      customerName: body.customerName,
      address: body.address,
      items,
    });
    const savedOrder = await this.orderRepo.save(order);
    await this.cartRepo.clear();
    return { message: 'Order placed successfully', order: savedOrder };
  }
}