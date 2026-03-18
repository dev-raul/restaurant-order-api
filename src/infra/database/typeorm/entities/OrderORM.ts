import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { UserORM } from './UserORM';
import { OrderItemORM } from './OrderItemORM';

export enum OrderType {
  DELIVERY = 'DELIVERY',
  PICKUP = 'PICKUP',
}

export enum OrderStatus {
  CREATED = 'CREATED',
  IN_PREPARATION = 'IN_PREPARATION',
  READY = 'READY',
  FINISHED = 'FINISHED',
  CANCELLED = 'CANCELLED',
}

@Entity('orders')
export class OrderORM {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'sequential_number' })
  sequentialNumber: number;

  @Column({ name: 'customer_id', nullable: true })
  customerId?: number;

  @ManyToOne(() => UserORM)
  @JoinColumn({ name: 'customer_id' })
  customer?: UserORM;

  @Column({ name: 'created_by_id' })
  createdById: number;

  @ManyToOne(() => UserORM)
  @JoinColumn({ name: 'created_by_id' })
  createdBy: UserORM;

  @Column({ name: 'order_type' })
  orderType: OrderType;

  @Column({ default: OrderStatus.CREATED })
  status: OrderStatus;

  @Column({ name: 'total_amount', type: 'decimal', precision: 10, scale: 2 })
  totalAmount: number;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @OneToMany(() => OrderItemORM, (item) => item.order, { cascade: true })
  items: OrderItemORM[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  constructor(data?: Partial<OrderORM>) {
    if (data) {
      Object.assign(this, data);
    }
  }
}
