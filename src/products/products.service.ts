import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThan } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productRepo: Repository<Product>,
    private usersService: UsersService, // Injected to validate user IDs
  ) {}

  async create(createProductDto: CreateProductDto) {
    const { name, price, userId } = createProductDto;
    
    const user = await this.usersService.findOne(userId);
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    const product = this.productRepo.create({ name, price, user });
    return this.productRepo.save(product);
  }

  findAll() {
    return this.productRepo.find({ relations: ['user'] });
  }

  async findOne(id: number) {
    const product = await this.productRepo.findOne({ where: { id }, relations: ['user'] });
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  findExpensive() {
    return this.productRepo.find({
      where: { price: MoreThan(100) },
      relations: ['user'],
    });
  }

  async findByUser(userId: number) {
    const user = await this.usersService.findOne(userId);
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }
    return this.productRepo.find({
      where: { user: { id: userId } },
      relations: ['user'],
    });
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    const product = await this.findOne(id); // Throws 404 if missing
    Object.assign(product, updateProductDto);
    return this.productRepo.save(product);
  }
}