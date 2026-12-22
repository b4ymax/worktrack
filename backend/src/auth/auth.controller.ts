import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto/login.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard/jwt-auth.guard.js';
import { CurrentUser } from './decorators/current-user/current-user.decorator.js';
import type { AuthenticatedUser } from './decorators/current-user/current-user.decorator.js';
import { Roles } from './decorators/roles/roles.decorator.js';
import { UserRole } from '../generated/prisma/enums.js';
import { RolesGuard } from './guards/roles.guard/roles.guard.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getProfile(@CurrentUser() user: AuthenticatedUser) {
    return user;
  }

  @Get('hr-only')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.HR)
  getHrDashboard() {
    return {
      message: 'Welcome to the HR dashboard',
    };
  }
}
