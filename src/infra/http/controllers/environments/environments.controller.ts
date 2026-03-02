import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiResponse, ApiTags, ApiOperation } from '@nestjs/swagger';
import {
  CreateEnvironmentUseCase,
  FindOneEnvironmentUseCase,
  FindAllEnvironmentsUseCase,
  UpdateEnvironmentUseCase,
  DeleteEnvironmentUseCase,
} from '@/domain/use-cases/';
import { CreateEnvironmentBody } from './dto/create-environment.dto';
import { UpdateEnvironmentBody } from './dto/update-environment.dto';

@ApiTags('environments')
@Controller('environments')
export class EnvironmentsController {
  constructor(
    private findAllEnvironmentsUseCase: FindAllEnvironmentsUseCase,
    private findOneEnvironmentUseCase: FindOneEnvironmentUseCase,
    private createEnvironmentUseCase: CreateEnvironmentUseCase,
    private updateEnvironmentUseCase: UpdateEnvironmentUseCase,
    private deleteEnvironmentUseCase: DeleteEnvironmentUseCase,
  ) {}

  @ApiOperation({ summary: 'List all environments' })
  @ApiResponse({ status: HttpStatus.OK })
  @Get()
  async list() {
    return this.findAllEnvironmentsUseCase.execute();
  }

  @ApiOperation({ summary: 'Get environment by ID' })
  @ApiResponse({ status: HttpStatus.OK })
  @Get(':id')
  async get(@Param('id') id: string) {
    return this.findOneEnvironmentUseCase.execute(id);
  }

  @ApiOperation({ summary: 'Create new environment' })
  @ApiResponse({ status: HttpStatus.CREATED })
  @Post()
  async create(@Body() body: CreateEnvironmentBody) {
    return this.createEnvironmentUseCase.execute(body);
  }

  @ApiOperation({ summary: 'Update environment' })
  @ApiResponse({ status: HttpStatus.OK })
  @Patch(':id')
  async update(@Param('id') id: string, @Body() body: UpdateEnvironmentBody) {
    return this.updateEnvironmentUseCase.execute(id, body);
  }

  @ApiOperation({ summary: 'Delete environment' })
  @ApiResponse({ status: HttpStatus.NO_CONTENT })
  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.deleteEnvironmentUseCase.execute(id);
  }
}
