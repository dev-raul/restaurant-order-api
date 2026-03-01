import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiResponse, ApiTags, ApiOperation } from '@nestjs/swagger';

import { Public } from '@/infra/auth/public';
import { UseCaseCreateSignIn } from '@/domain/use-cases/auth/create-signin';
import { CreateSignInBody } from './dto/create-signin-body';
import { CreateSignInResponse } from './dto/create-signin-response';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private useCaseCreateSignIn: UseCaseCreateSignIn) {}

  @ApiOperation({ summary: 'Create user signin' })
  @ApiResponse({
    type: CreateSignInResponse,
    status: HttpStatus.OK,
  })
  @HttpCode(HttpStatus.OK)
  @Post('signin')
  @Public()
  async signIn(@Body() body: CreateSignInBody): Promise<CreateSignInResponse> {
    const { accessToken, refreshToken } =
      await this.useCaseCreateSignIn.execute(body);

    return { accessToken, refreshToken };
  }
}
