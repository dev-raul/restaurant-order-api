import { HttpException, HttpStatus } from '@nestjs/common';

export class InvalidCredentialError extends HttpException {
  constructor() {
    super(`Credenciais inválidas.`, HttpStatus.BAD_REQUEST);
  }
}
