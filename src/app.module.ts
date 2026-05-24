import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Makes .env variables available everywhere
    }),
    TypeOrmModule.forRoot({
  type: 'oracle',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '1521', 10),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  serviceName: process.env.DB_SID, // <-- Change 'sid' to 'serviceName' here!
  autoLoadEntities: true,
  synchronize: true, // This will automatically create your USERS and PRODUCTS tables now!
}),
    UsersModule,
    ProductsModule,
  ],
})
export class AppModule {}