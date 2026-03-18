import { JwtModuleOptions, JwtSignOptions } from '@nestjs/jwt';

export const JWT_SECRET = process.env.JWT_SECRET;
export const JWT_SECRET_EXPIRE_IN = (process.env.JWT_SECRET_EXPIRE_IN ??
  '1d') as JwtSignOptions['expiresIn'];

export const JWT_REFRESH_TOKEN_SECRET = process.env.JWT_REFRESH_TOKEN_SECRET;
export const JWT_REFRESH_TOKEN_SECRET_EXPIRE_IN: JwtSignOptions['expiresIn'] =
  (process.env.JWT_REFRESH_TOKEN_SECRET_EXPIRE_IN ??
    '2d') as JwtSignOptions['expiresIn'];

export const jwtConfig: JwtModuleOptions = {
  global: true,
  secret: JWT_SECRET,
};
