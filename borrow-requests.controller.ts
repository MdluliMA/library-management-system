import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('borrow-requests') @UseGuards(JwtAuthGuard)
export class BorrowRequestsController {
  constructor(private readonly service: BorrowRequestsService) {}
  @Post() create(@Req() req: any, @Body() dto: CreateBorrowRequestDto) { return this.service.create(req.user.id, dto); }
  @Get() @UseGuards(RolesGuard) @Roles('LIBRARIAN') findAll() { return this.service.findAll(); }
  @Patch(':id') @UseGuards(RolesGuard) @Roles('LIBRARIAN') update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBorrowRequestDto) { return this.service.update(id, dto); }
}
