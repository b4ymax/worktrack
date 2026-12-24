import { Injectable, NotFoundException } from '@nestjs/common';
import { hash } from 'bcrypt';
import { UserRole } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateEmployeeDto } from './dto/create-employee.dto/create-employee.dto.js';
import { UpdateEmployeeDto } from './dto/update-employee.dto/update-employee.dto.js';

@Injectable()
export class EmployeesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.employee.findMany();
  }

  async findOne(id: number) {
    const employee = await this.prisma.employee.findUnique({
      where: { id },
    });

    if (!employee) {
      throw new NotFoundException('Employee not found');
    }

    return employee;
  }

  async create(createEmployeeDto: CreateEmployeeDto) {
    const hashedPassword = await hash(createEmployeeDto.password, 10);

    return this.prisma.employee.create({
      data: {
        employeeCode: createEmployeeDto.employeeCode,
        firstName: createEmployeeDto.firstName,
        lastName: createEmployeeDto.lastName,
        department: createEmployeeDto.department,
        position: createEmployeeDto.position,
        phone: createEmployeeDto.phone,
        user: {
          create: {
            email: createEmployeeDto.email,
            passwordHash: hashedPassword,
            role: UserRole.EMPLOYEE,
          },
        },
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            role: true,
          },
        },
      },
    });
  }

  async update(id: number, updateEmployeeDto: UpdateEmployeeDto) {
    const employee = await this.prisma.employee.findUnique({
      where: { id },
      include: { user: true },
    });

    if (!employee) {
      throw new NotFoundException('Employee not found');
    }

    const { email, ...employeeData } = updateEmployeeDto;

    return this.prisma.$transaction(async (tx) => {
      const updatedEmployee = await tx.employee.update({
        where: { id },
        data: employeeData,
      });

      if (email && employee.user) {
        await tx.user.update({
          where: { id: employee.user.id },
          data: { email },
        });
      }

      return updatedEmployee;
    });
  }

  async delete(id: number) {
    const employee = await this.prisma.employee.findUnique({
      where: { id },
      include: { user: true },
    });

    if (!employee) {
      throw new NotFoundException('Employee not found');
    }

    return this.prisma.$transaction(async (tx) => {
      if (employee.user) {
        await tx.user.delete({
          where: { id: employee.user.id },
        });
      }

      return tx.employee.delete({
        where: { id },
      });
    });
  }
}
