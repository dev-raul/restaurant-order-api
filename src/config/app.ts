import 'dotenv/config';

export const PORT = Number(process.env.PORT ?? 3333);
export const ENV = process.env.NODE_ENV ?? 'development';
export const APP_NAME = process.env.APP_NAME ?? 'Restaurant Order API';
export const APP_VERSION = process.env.APP_VERSION ?? '1.0.0';

export const SUPER_ADMIN_NAME =
  process.env.SUPER_ADMIN_NAME?.toString() ?? 'admin';
export const SUPER_ADMIN_EMAIL =
  process.env.SUPER_ADMIN_EMAIL?.toString() ?? 'admin@mail.com';
