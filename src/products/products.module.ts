import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { Product } from './product.entity';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Product]),
    UsersModule, // Import UsersModule to use UsersService inside ProductsService
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}