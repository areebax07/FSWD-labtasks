import { IsString, IsNumber, IsOptional, IsEmail, Min } from 'class-validator';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsString()
  category: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsOptional()
  @IsString()
  badge?: string;

  @IsOptional()
  @IsString()
  image?: string;
}

export class CartItemDto {
  @IsNumber()
  productId: number;

  @IsString()
  name: string;

  @IsNumber()
  price: number;

  @IsOptional()
  @IsNumber()
  quantity?: number;
}

export class UserAuthDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsEmail()
  email: string;

  @IsString()
  password: string;
}

export class CheckoutDto {
  @IsString()
  customerName: string;

  @IsOptional()
  @IsString()
  address?: string;
}