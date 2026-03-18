import { Injectable } from '@nestjs/common';

@Injectable()
export abstract class DailySequencesRepository {
  abstract getNextNumber(date: string): Promise<number>;
}
