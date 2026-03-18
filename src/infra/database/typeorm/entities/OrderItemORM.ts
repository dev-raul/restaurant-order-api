import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { OrderORM } from './OrderORM';
import { ProductORM } from './ProductORM';

@Entity('order_items')
export class OrderItemORM {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'order_id' })
  orderId: string;

  @ManyToOne(() => OrderORM, (order) => order.items)
  @JoinColumn({ name: 'order_id' })
  order: OrderORM;

  @Column({ name: 'product_id' })
  productId: string;

  @ManyToOne(() => ProductORM)
  @JoinColumn({ name: 'product_id' })
  product: ProductORM;

  @Column()
  quantity: number;

  @Column({ name: 'unit_price', type: 'decimal', precision: 10, scale: 2 })
  unitPrice: number;

  @Column({ name: 'total_price', type: 'decimal', precision: 10, scale: 2 })
  totalPrice: number;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  constructor(data?: Partial<OrderItemORM>) {
    if (data) {
      Object.assign(this, data);
    }
  }
}
