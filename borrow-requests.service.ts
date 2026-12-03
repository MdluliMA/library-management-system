import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { calculateFine } from './fine-calculator';

const FINE_RATE_PER_DAY = Number(process.env.FINE_RATE_PER_DAY ?? 5);
@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(userId: number, dto: CreateBorrowRequestDto) {
    const books = await this.prisma.book.findMany({ where: { id: { in: dto.bookIds } }, select: { id: true } });
    if (books.length !== dto.bookIds.length) throw new BadRequestException('One or more books do not exist.');
    return this.prisma.$transaction(dto.bookIds.map(bookId => this.prisma.borrowRequest.create({
      data: { userId, bookId }, include: { book: { include: { genre: true } } },
    })));
  }
  findAll() { return this.prisma.borrowRequest.findMany({ include: { user: { select: { id: true, name: true, email: true } }, book: true }, orderBy: { createdAt: 'desc' } }); }
  async update(id: number, dto: UpdateBorrowRequestDto) {
    const existing = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Borrow request not found.');
    const data: any = { status: dto.status };
    if (dto.dueDate) data.dueDate = new Date(dto.dueDate);
    if (dto.status === BorrowStatus.RETURNED) {
      const returnedAt = new Date(); data.returnedAt = returnedAt;
      data.fineAmount = existing.dueDate ? calculateFine(existing.dueDate, returnedAt, FINE_RATE_PER_DAY) : 0;
    }
    return this.prisma.borrowRequest.update({ where: { id }, data, include: { user: { select: { id: true, name: true, email: true } }, book: true } });
  }
}
