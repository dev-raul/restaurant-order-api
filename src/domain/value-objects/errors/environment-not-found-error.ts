import { NotFoundException } from '@nestjs/common';

export class EnvironmentNotFoundError extends NotFoundException {
  constructor(id: string) {
    super(`Ambiente com ID '${id}' não encontrado.`);
  }
}
