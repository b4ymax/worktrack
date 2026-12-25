import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EmployeeStatus } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class AttendanceService {
  constructor(private readonly prisma: PrismaService) {}

  async clockIn(userId: number, photoUrl: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { employee: true },
    });

    if (!user?.employee) {
      throw new ForbiddenException(
        'No employee profile is linked to this account',
      );
    }

    if (user.employee.status !== EmployeeStatus.ACTIVE) {
      throw new ForbiddenException('Employee account is inactive');
    }

    const now = new Date();

    const dateParts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Jakarta',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(now);

    const year = Number(dateParts.find((part) => part.type === 'year')!.value);
    const month = Number(
      dateParts.find((part) => part.type === 'month')!.value,
    );
    const day = Number(dateParts.find((part) => part.type === 'day')!.value);

    const attendanceDate = new Date(Date.UTC(year, month - 1, day));

    const existingAttendance = await this.prisma.attendance.findUnique({
      where: {
        employeeId_attendanceDate: {
          employeeId: user.employee.id,
          attendanceDate,
        },
      },
    });

    if (existingAttendance) {
      throw new ConflictException('You have already clocked in today');
    }

    return this.prisma.attendance.create({
      data: {
        employeeId: user.employee.id,
        attendanceDate,
        clockInAt: now,
        clockInPhotoUrl: photoUrl,
      },
    });
  }

  async clockOut(userId: number, photoUrl: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { employee: true },
    });

    if (!user?.employee) {
      throw new ForbiddenException(
        'No employee profile is linked to this account',
      );
    }

    if (user.employee.status !== EmployeeStatus.ACTIVE) {
      throw new ForbiddenException('Employee account is inactive');
    }

    const now = new Date();

    const dateParts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Jakarta',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(now);

    const year = Number(dateParts.find((part) => part.type === 'year')!.value);
    const month = Number(
      dateParts.find((part) => part.type === 'month')!.value,
    );
    const day = Number(dateParts.find((part) => part.type === 'day')!.value);

    const attendanceDate = new Date(Date.UTC(year, month - 1, day));

    const attendance = await this.prisma.attendance.findUnique({
      where: {
        employeeId_attendanceDate: {
          employeeId: user.employee.id,
          attendanceDate,
        },
      },
    });

    if (!attendance) {
      throw new ConflictException('You must clock in before clocking out');
    }

    if (attendance.clockOutAt) {
      throw new ConflictException('You have already clocked out today');
    }

    return this.prisma.attendance.update({
      where: { id: attendance.id },
      data: {
        clockOutAt: now,
        clockOutPhotoUrl: photoUrl,
      },
    });
  }

  async findAll(date?: string, search?: string) {
    let attendanceDate: Date | undefined;

    if (date) {
      const parsedDate = new Date(`${date}T00:00:00.000Z`);

      if (
        Number.isNaN(parsedDate.getTime()) ||
        parsedDate.toISOString().slice(0, 10) !== date
      ) {
        throw new BadRequestException('Invalid date format. Use YYYY-MM-DD');
      }

      attendanceDate = parsedDate;
    }

    const attendances = await this.prisma.attendance.findMany({
      where: {
        ...(attendanceDate && { attendanceDate }),
        ...(search && {
          employee: {
            OR: [
              { employeeCode: { contains: search } },
              { firstName: { contains: search } },
              { lastName: { contains: search } },
            ],
          },
        }),
      },
      include: {
        employee: true,
      },
      orderBy: [{ attendanceDate: 'desc' }, { clockInAt: 'desc' }],
    });

    return attendances.map((attendance) => ({
      ...attendance,
      workingMinutes: attendance.clockOutAt
        ? Math.floor(
            (attendance.clockOutAt.getTime() - attendance.clockInAt.getTime()) /
              60000,
          )
        : null,
    }));
  }

  async findMyAttendance(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { employee: true },
    });

    if (!user?.employee) {
      throw new ForbiddenException(
        'No employee profile is linked to this account',
      );
    }

    const attendances = await this.prisma.attendance.findMany({
      where: {
        employeeId: user.employee.id,
      },
      orderBy: {
        attendanceDate: 'desc',
      },
    });

    return attendances.map((attendance) => ({
      ...attendance,
      workingMinutes: attendance.clockOutAt
        ? Math.floor(
            (attendance.clockOutAt.getTime() -
              attendance.clockInAt!.getTime()) /
              60000,
          )
        : null,
    }));
  }

  async findOne(id: number) {
    const attendance = await this.prisma.attendance.findUnique({
      where: { id },
      include: {
        employee: true,
      },
    });

    if (!attendance) {
      throw new NotFoundException('Attendance record not found');
    }

    return {
      ...attendance,
      workingMinutes: attendance.clockOutAt
        ? Math.floor(
            (attendance.clockOutAt.getTime() - attendance.clockInAt.getTime()) /
              60000,
          )
        : null,
    };
  }
}
