import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
@Controller('bookings') @UseGuards(JwtAuthGuard)
export class BookingsController {
  constructor(private readonly service: BookingsService) {}
  @Post() create(@Req() req: any, @Body() dto: CreateBookingDto) { return this.service.create(req.user.id, dto); }
  @Get() @UseGuards(RolesGuard) @Roles('LIBRARIAN') findAll() { return this.service.findAll(); }
}
