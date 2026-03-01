import { mock, MockProxy } from 'jest-mock-extended';

import { UseCaseCreateSignIn } from '@/domain/use-cases/auth/create-signin';
import { AuthController } from './auth.controller';
import { userMock } from '@/test/__mock__/user';

describe('AuthController', () => {
  let useCaseCreateSignIn: MockProxy<UseCaseCreateSignIn>;

  let authController: AuthController;

  beforeEach(async () => {
    useCaseCreateSignIn = mock<UseCaseCreateSignIn>();

    authController = new AuthController(useCaseCreateSignIn);
  });

  it('should create signin', async () => {
    const tokenData = {
      accessToken: 'accessToken',
      refreshToken: 'refreshToken',
    };
    useCaseCreateSignIn.execute.mockResolvedValue(tokenData);

    expect(
      await authController.signIn({
        email: userMock.email,
        password: userMock.password,
      }),
    ).toEqual(tokenData);
  });
});
