import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('daily_sequences')
export class DailySequenceORM {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date', unique: true })
  date: string;

  @Column({ name: 'last_number', default: 0 })
  lastNumber: number;

  constructor(data?: Partial<DailySequenceORM>) {
    if (data) {
      Object.assign(this, data);
    }
  }
}
