import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ConflictException } from '@nestjs/common';
import { PrismaService } from '../../common/services/prisma.service';
import { Task, User } from '@prisma/client';
import { CreateUserDto } from './dto/create.user.dto';
import { UpdateUserDto } from './dto/update.user.dto';
import { UtilService } from 'src/common/services/util.service';

@Injectable()
export class UserService {
  constructor(
    @Inject('POSTGRES_CONNECTION') private db: any,
    private prisma: PrismaService,
    private utilSvc: UtilService
  ) {}
  login(): string {
    return 'Autenticación correcta';
  }

  private users: any[] = [];

  async getUsers(id: any): Promise<Omit<User, 'password'| 'refresh_token'>[]> {
  return await this.prisma.user.findMany({
    orderBy: { name: 'asc' },
    select: {
      id: true,
      name: true,
      lastname: true,
      username: true,
      created_dt: true,
    },
   /* where:{
      id:{
        not
      }
    }*/
  });
}
/* async getUsers(): Promise<Omit<User, 'password' | 'refresh_token'>[]> {
  return await this.prisma.user.findMany({
    orderBy: { name: 'asc' },
    select: {
      id: true,
      name: true,
      lastname: true,
      username: true,
      created_dt: true
    }
  });
}*/ 

 async getUserById(id: number): Promise<Omit<User, 'password' | 'refresh_token'>> {
  const user = await this.prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      lastname: true,
      username: true,
      created_dt: true,
    },
  });

  if (!user) {
    throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
  }

  return user;
}
  async insertUser(user: CreateUserDto): Promise<Omit<User, 'password' | 'refresh_token'>> {

  const username = user.username;

  const sameUser = await this.prisma.user.findUnique({
    where: { username },
  });

  if (sameUser) {
    throw new ConflictException(
      `El usuario con username '${username}' ya existe`,
    );
  }

  // 🔐 Hashear contraseña
  const hashedPassword = await this.utilSvc.hashPassword(user.password);

  const newUser = await this.prisma.user.create({
    data: {
      ...user,
      password: hashedPassword
    },
    select: {
      id: true,
      name: true,
      lastname: true,
      username: true,
      created_dt: true
    }
  });

  return newUser;
}

  async updateUser(id: number, userUpdate: UpdateUserDto): Promise<Omit<User, 'password' | 'refresh_token'>> {
  return await this.prisma.user.update({
    where: { id },
    data: userUpdate,
    select: {
      id: true,
      name: true,
      lastname: true,
      username: true,
      created_dt: true,
    },
  });
}

  async deleteUser(id: number): Promise<boolean> {
    const deletedUser = await this.prisma.user.delete({ where: { id } });

    return deletedUser ? true : false;
  }

  async getTaskByUser(id: number): Promise<Task[]> {
    const tasks = await this.prisma.task.findMany({
      where: { user_id: id },
    });

    return tasks;
  }
}
