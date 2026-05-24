import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import type { User } from '../users/user.entity';

@Entity('PRODUCTS')
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column('number')
  price!: number;

  // Change the target to the string 'User'
  @ManyToOne('User', (user: User) => user.products)
  user!: User;
}