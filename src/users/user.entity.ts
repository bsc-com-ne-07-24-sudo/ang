import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
// 1. Import the type wrapper instead of using it as a direct value instance
import type { Product } from '../products/product.entity'; 

@Entity('USERS')
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  username!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  // 2. Change the relationship arrow function target to a string matching the class name
  @OneToMany('Product', (product: Product) => product.user)
  products!: Product[];
}