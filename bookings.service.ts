import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(userId: number, dto: CreateBookingDto) {
    const start = new Date(dto.startTime); const end = new Date(dto.endTime);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || start >= end) throw new BadRequestException('endTime must be later than startTime.');
    const date = new Date(dto.date);
    if (Number.isNaN(date.getTime()) || start.toDateString() !== date.toDateString() || end.toDateString() !== date.toDateString()) throw new BadRequestException('Booking times must fall on the selected date.');
    const space = await this.prisma.space.findUnique({ where: { id: dto.spaceId } });
    if (!space) throw new NotFoundException('Space not found.');
    const conflict = await this.prisma.booking.findFirst({ where: { spaceId: dto.spaceId, status: { not: BookingStatus.CANCELLED }, startsAt: { lt: end }, endsAt: { gt: start } } });
    if (conflict) throw new ConflictException('This space is already booked for part of that time.');
    return this.prisma.booking.create({ data: { userId, spaceId: dto.spaceId, startsAt: start, endsAt: end }, include: { space: true } });
  }
  findAll() { return this.prisma.booking.findMany({ include: { user: { select: { id: true, name: true, email: true } }, space: true }, orderBy: { startsAt: 'asc' } }); }
}
