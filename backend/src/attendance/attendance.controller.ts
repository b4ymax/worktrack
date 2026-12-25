import {
  BadRequestException,
  Controller,
  Get,
  Post,
  Query,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  ParseIntPipe,
  Param,
} from '@nestjs/common';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { AttendanceService } from './attendance.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard/roles.guard.js';
import { Roles } from '../auth/decorators/roles/roles.decorator.js';
import { CurrentUser } from '../auth/decorators/current-user/current-user.decorator.js';
import type { AuthenticatedUser } from '../auth/decorators/current-user/current-user.decorator.js';
import { UserRole } from '../generated/prisma/enums.js';
import { FileInterceptor } from '@nestjs/platform-express';
import type { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface.js';

const attendancePhotoUploadOptions: MulterOptions = {
  storage: diskStorage({
    destination: './uploads/attendance',
    filename: (_request, file, callback) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);

      callback(null, `${uniqueSuffix}${extname(file.originalname)}`);
    },
  }),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (_request, file, callback) => {
    if (!file.mimetype.startsWith('image/')) {
      return callback(new Error('Only image files are allowed'), false);
    }

    callback(null, true);
  },
};

@Controller('attendance')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Get()
  @Roles(UserRole.HR)
  findAll(@Query('date') date?: string, @Query('search') search?: string) {
    return this.attendanceService.findAll(date, search);
  }

  @Get('my')
  @Roles(UserRole.EMPLOYEE)
  findMyAttendance(@CurrentUser() user: AuthenticatedUser) {
    return this.attendanceService.findMyAttendance(user.userId);
  }

  @Get(':id')
  @Roles(UserRole.HR)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.attendanceService.findOne(id);
  }

  @Post('clock-in')
  @Roles(UserRole.EMPLOYEE)
  @UseInterceptors(FileInterceptor('photo', attendancePhotoUploadOptions))
  clockIn(
    @CurrentUser() user: AuthenticatedUser,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('Attendance photo is required');
    }

    return this.attendanceService.clockIn(
      user.userId,
      `/uploads/attendance/${file.filename}`,
    );
  }

  @Post('clock-out')
  @Roles(UserRole.EMPLOYEE)
  @UseInterceptors(FileInterceptor('photo', attendancePhotoUploadOptions))
  clockOut(
    @CurrentUser() user: AuthenticatedUser,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('Attendance photo is required');
    }

    return this.attendanceService.clockOut(
      user.userId,
      `/uploads/attendance/${file.filename}`,
    );
  }
}
