import { HttpException, HttpStatus } from '@nestjs/common';

export class EmailBadFormattedError extends HttpException {
  constructor(email: string) {
    super(
      `O email '${email}' está com o formato inválido.`,
      HttpStatus.BAD_REQUEST,
    );
  }
}
