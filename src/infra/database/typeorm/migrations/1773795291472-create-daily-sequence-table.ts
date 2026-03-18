import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateDailySequenceTable1773795291472 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'daily_sequences',
        columns: [
          {
            name: 'id',
            type: 'serial',
            isPrimary: true,
          },
          {
            name: 'date',
            type: 'date',
            isUnique: true,
          },
          {
            name: 'last_number',
            type: 'integer',
            default: 0,
          },
        ],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('daily_sequences');
  }
}
