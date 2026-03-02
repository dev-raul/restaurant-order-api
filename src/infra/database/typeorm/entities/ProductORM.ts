import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { EnvironmentORM } from './EnvironmentORM';

@Entity('products')
export class ProductORM {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'environment_id' })
  environmentId: string;

  @ManyToOne(() => EnvironmentORM)
  @JoinColumn({ name: 'environment_id' })
  environment: EnvironmentORM;

  @Column()
  name: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({ name: 'image_url', nullable: true })
  imageUrl?: string;

  @Column({ name: 'preparation_time_minutes' })
  preparationTimeMinutes: number;

  @Column({ default: true })
  active: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  constructor(data?: Partial<ProductORM>) {
    if (data) {
      Object.assign(this, data);
    }
  }
}
