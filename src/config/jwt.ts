import { JwtModuleOptions } from '@nestjs/jwt';

export const JWT_SECRET = process.env.JWT_SECRET;
export const JWT_SECRET_EXPIRE_IN = Number(process.env.JWT_SECRET_EXPIRE_IN);

export const JWT_REFRESH_TOKEN_SECRET = process.env.JWT_REFRESH_TOKEN_SECRET;
export const JWT_REFRESH_TOKEN_SECRET_EXPIRE_IN = Number(
  process.env.JWT_REFRESH_TOKEN_SECRET_EXPIRE_IN,
);

export const jwtConfig: JwtModuleOptions = {
  global: true,
  secret: JWT_SECRET,
};
