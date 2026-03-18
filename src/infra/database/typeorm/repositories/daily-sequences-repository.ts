import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { DailySequencesRepository } from '@/domain/repositories/daily-sequences.repository';
import { DailySequenceORM } from '../entities';

@Injectable()
export class TypeOrmDailySequencesRepository
  extends Repository<DailySequenceORM>
  implements DailySequencesRepository
{
  constructor(private dataSource: DataSource) {
    super(DailySequenceORM, dataSource.createEntityManager());
  }

  async getNextNumber(date: string): Promise<number> {
    return this.dataSource.transaction(async (manager) => {
      let sequence = await manager.findOne(DailySequenceORM, {
        where: { date },
        lock: { mode: 'pessimistic_write' },
      });

      if (!sequence) {
        sequence = manager.create(DailySequenceORM, { date, lastNumber: 1 });
      } else {
        sequence.lastNumber += 1;
      }

      await manager.save(sequence);
      return sequence.lastNumber;
    });
  }
}
