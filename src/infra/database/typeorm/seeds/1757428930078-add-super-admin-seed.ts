import { SUPER_ADMIN_EMAIL, SUPER_ADMIN_NAME } from '@/config/app';
import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddSuperAdminSeed1757428930078 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    queryRunner.query(
      `INSERT INTO public.cms_users(id, "name", email, active, "password", created_at, updated_at, deleted_at)VALUES(1, '${SUPER_ADMIN_NAME}', '${SUPER_ADMIN_EMAIL}', true, '$2b$05$SGUqFW6ArwrXfkgbincyn.r3yClnF4QhRabFQXD4Cdy4sLteOToVm', '2025-09-09 12:01:51.370', '2025-09-09 12:01:51.370', NULL);`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    queryRunner.query(
      `DELETE FROM public.cms_users WHERE email=${SUPER_ADMIN_EMAIL};`,
    );
  }
}
