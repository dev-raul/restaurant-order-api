import { mock, MockProxy } from 'jest-mock-extended';
import { JwtService } from '@nestjs/jwt';

import {
  EmailBadFormattedError,
  InvalidCredentialError,
} from '@/domain/value-objects';
import { EncryptorService } from '@/domain/services';
import { UsersRepository } from '@/domain/repositories';
import { userMock } from '@/test/__mock__/user';
import { UseCaseCreateSignIn } from './create-signin';

describe('UseCaseCreateSignIn', () => {
  let useCaseCreateSignIn: UseCaseCreateSignIn;
  let userRepository: MockProxy<UsersRepository>;
  let encryptorService: MockProxy<EncryptorService>;
  let jwtService: MockProxy<JwtService>;

  const dataToken = {
    accessToken: 'ACCESS_TOKEN',
    refreshToken: 'REFRESH_TOKEN',
  };

  beforeEach(async () => {
    encryptorService = mock<EncryptorService>();
    userRepository = mock<UsersRepository>();
    jwtService = mock<JwtService>();
    useCaseCreateSignIn = new UseCaseCreateSignIn(
      userRepository,
      encryptorService,
      jwtService,
    );
  });

  it('should error to email bad formated', async () => {
    await expect(
      useCaseCreateSignIn.execute({
        email: 'invalid-email',
        password: userMock.password,
      }),
    ).rejects.toThrow(EmailBadFormattedError);
  });

  it('should error to not exist user', async () => {
    userRepository.findByEmail.mockResolvedValue(null);
    await expect(
      useCaseCreateSignIn.execute({
        email: userMock.email,
        password: userMock.password,
      }),
    ).rejects.toThrow(InvalidCredentialError);
  });

  it('should error to invalid credential', async () => {
    userRepository.findByEmail.mockResolvedValue(userMock);
    encryptorService.compare.mockResolvedValue(false);

    await expect(
      useCaseCreateSignIn.execute({
        email: userMock.email,
        password: 'password',
      }),
    ).rejects.toThrow(InvalidCredentialError);
  });

  it('should create signin', async () => {
    userRepository.findByEmail.mockResolvedValue(userMock);
    encryptorService.compare.mockResolvedValue(true);
    jwtService.signAsync.mockResolvedValueOnce(dataToken.accessToken);
    jwtService.signAsync.mockResolvedValue(dataToken.refreshToken);

    expect(
      await useCaseCreateSignIn.execute({
        email: userMock.email,
        password: userMock.password,
      }),
    ).toEqual(dataToken);
  });
});
