import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class CreateSignInBody {
  @ApiProperty({ example: 'user@mail.com' })
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: 'Sua_Senha_Secreta' })
  @IsNotEmpty()
  password: string;
}
