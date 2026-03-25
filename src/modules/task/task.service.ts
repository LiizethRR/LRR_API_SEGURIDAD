import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create.task-dto';
import { Task } from './entities/task.entitie';
import { UpdateTaskDto } from './dto/update.task.dto';
import { PrismaService } from '../../common/services/prisma.service';

@Injectable()
export class TaskService {
  constructor(private prisma: PrismaService) {}

  async getTasks(user_id: number): Promise<Task[]> {
    const tasks = await this.prisma.task.findMany({
    
    where:{
      user_id: user_id
    }
  });
  return tasks;
  }

  async getTaskById(id: number, user_id: number): Promise<Task> {
    const task = await this.prisma.task.findUnique({
     where: { id, user_id },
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

  async update(id: number, taskUpdate: UpdateTaskDto, user_id: number): Promise<Task> {
    const task = await this.prisma.task.update({
      where: { id, user_id },
      data: taskUpdate,
    });

    return task;
  }

  async deleteTask(id: number,): Promise<boolean> {
    await this.prisma.task.delete({
      where: { id },
    });

    return true;
  }
}
