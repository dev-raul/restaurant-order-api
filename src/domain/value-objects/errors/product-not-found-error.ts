import { HttpException, HttpStatus } from '@nestjs/common';

export class ProductNotFoundError extends HttpException {
  constructor(id: string) {
    super(`Produto com ID '${id}' não encontrado.`, HttpStatus.NOT_FOUND);
  }
}
