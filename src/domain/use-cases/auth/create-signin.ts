import { Injectable } from '@nestjs/common';

import {
  JWT_REFRESH_TOKEN_SECRET,
  JWT_REFRESH_TOKEN_SECRET_EXPIRE_IN,
  JWT_SECRET,
  JWT_SECRET_EXPIRE_IN,
} from '@/config/jwt';
import { EncryptorService } from '@/domain/services/encryptor/encriptor.service';
import { EmailBadFormattedError } from '@/domain/value-objects/errors/email-bad-formatted-error';
import { InvalidCredentialError } from '@/domain/value-objects/errors/invalid-credential-error';
import { UsersRepository } from '@/domain/repositories/users.repository';
import { Email } from '@/domain/value-objects/email';
import { JwtService } from '@nestjs/jwt';

type UseCaseCreateSignInRequest = {
  email: string;
  password: string;
};

type UseCaseCreateSignInResponse = {
  accessToken: string;
  refreshToken: string;
};

@Injectable()
export class UseCaseCreateSignIn {
  constructor(
    private cmsUserRepository: UsersRepository,
    private encryptorService: EncryptorService,
    private jwtService: JwtService,
  ) {}
  async execute({
    email,
    password,
  }: UseCaseCreateSignInRequest): Promise<UseCaseCreateSignInResponse> {
    if (!Email.validate(email)) {
      throw new EmailBadFormattedError(email);
    }

    const user = await this.cmsUserRepository.findByEmail(email);

    if (!user) throw new InvalidCredentialError();

    const isValidPassword = await this.encryptorService.compare(
      password,
      user.password,
    );

    if (!isValidPassword) throw new InvalidCredentialError();

    const accessToken = await this.jwtService.signAsync(
      {
        sub: user.id,
      },
      {
        secret: JWT_SECRET,
        expiresIn: JWT_SECRET_EXPIRE_IN,
      },
    );

    const refreshToken = await this.jwtService.signAsync(
      {
        sub: user.id,
      },
      {
        secret: JWT_REFRESH_TOKEN_SECRET,
        expiresIn: JWT_REFRESH_TOKEN_SECRET_EXPIRE_IN,
      },
    );

    return { accessToken, refreshToken };
  }
}
