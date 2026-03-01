export const DB_HOST = process.env.DB_HOST ?? 'localhost';
export const DB_USER = process.env.DB_USER ?? 'postgres';
export const DB_PASSWORD = process.env.DB_PASS ?? 'root';
export const DB_PORT = Number(process.env.DB_PORT) ?? 5432;
export const DB_NAME = process.env.DB_NAME ?? 'restaurant_order';

export const DATABASE_CONFIG = {
  host: DB_HOST,
  port: DB_PORT,
  username: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
};
