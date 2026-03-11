import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create.task-dto';
import { Task } from './entities/task.entitie';
import { UpdateTaskDto } from './dto/update.task.dto';
import { PrismaService } from '../../common/services/prisma.service';

@Injectable()
export class TaskService {
  constructor(private prisma: PrismaService) {}

  async getTasks(): Promise<Task[]> {
    return this.prisma.task.findMany();
  }

  async getTaskById(id: number): Promise<Task> {
    const task = await this.prisma.task.findUnique({
      where: { id },
    });

    if (!task) {
      throw new NotFoundException(`Task ${id} not found`);
    }

    return task;
  }

  async insert(task: CreateTaskDto): Promise<Task> {
    const newTask = await this.prisma.task.create({
      data: {
        name: task.name,
        description: task.description,
        priority: task.priority,
        user: {
          connect: { id: task.user_id },
        },
      },
    });

    return newTask;
  }

  async update(id: number, taskUpdate: UpdateTaskDto): Promise<Task> {
    const task = await this.prisma.task.update({
      where: { id },
      data: taskUpdate,
    });

    return task;
  }

  async deleteTask(id: number): Promise<boolean> {
    await this.prisma.task.delete({
      where: { id },
    });

    return true;
  }
}
