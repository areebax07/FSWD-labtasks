import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule, InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';
import * as path from 'path';
import { ProductsModule } from './modules/products.module';
import { CartModule } from './modules/cart.module';
import { UsersModule } from './modules/users.module';
import { OrdersModule } from './modules/orders.module';
import { Product, CartItem, User, Order } from './entities/store.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 5432,
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'areeba123',
      database: process.env.DB_NAME || 'jewelry_store',
      entities: [Product, CartItem, User, Order],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([Product]),
    ProductsModule,
    CartModule,
    UsersModule,
    OrdersModule,
  ],
})
export class AppModule implements OnModuleInit {
  constructor(
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
  ) {}

  async onModuleInit() {
    const count = await this.productRepo.count();
    const seedPath = path.join(process.cwd(), 'store-data.json');
    if (count === 0 && fs.existsSync(seedPath)) {
      const raw = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
      if (Array.isArray(raw.products) && raw.products.length > 0) {
        const items = raw.products.map(({ id, ...rest }) => rest);
        await this.productRepo.save(items);
      }
    }
  }
}