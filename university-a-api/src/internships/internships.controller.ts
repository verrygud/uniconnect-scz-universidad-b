import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateInternshipDto } from './dto/create-internship.dto';
import { UpdateStatusDto } from './dto/update-status.dto';
import { InternshipsService } from './internships.service';

@Controller('internships')
export class InternshipsController {
  constructor(private readonly internshipsService: InternshipsService) {}

  @Post()
  create(@Body() dto: CreateInternshipDto) {
    return this.internshipsService.create(dto);
  }

  @Get()
  findAll() {
    return this.internshipsService.findAll();
  }

  @Get('student/:matricula')
  findByMatricula(@Param('matricula') matricula: string) {
    return this.internshipsService.findByMatricula(matricula);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.internshipsService.findOne(id);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateStatusDto,
  ) {
    return this.internshipsService.updateStatus(id, dto);
  }
}
