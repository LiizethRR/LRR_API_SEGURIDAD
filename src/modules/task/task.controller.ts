import { Body, Controller, Delete, Get, HttpCode, HttpException, HttpStatus, NotFoundException, Param, ParseIntPipe, Post, Put, Req, UseGuards } from "@nestjs/common";
import { TaskService } from "./task.service";
import { CreateTask } from "../auth/dto/create-tasl.dto";
import { CreateTaskDto } from "./dto/create.task-dto";
import { UpdateTaskDto } from "./dto/update.task.dto";
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Task } from "./entities/task.entitie";
import { AuthGuard } from "src/common/guards/auth.guard";



@Controller('api/task')
@UseGuards(AuthGuard)
@ApiTags("Tareas")
export class TaskController {

  constructor(private readonly taskSvc: TaskService) {}

  @Get()
  public async getTask(@Req() request: any): Promise<Task[]> {
    const  user = request.user;
    return this.taskSvc.getTasks(user.id);
  }

  @Get(':id')
  @HttpCode(200)
  public async getTaskById(@Req() request: any, @Param("id", ParseIntPipe) id: number
  ): Promise<Task> {

    const task = await this.taskSvc.getTaskById(id, request.user.id);

    if (!task) {
      throw new HttpException(
        `Tarea con ID ${id} no encontrada`,
        HttpStatus.NOT_FOUND
      );
    }

    return task;
  }

  @Post()
  @ApiOperation({ summary: 'Insert a task in the db' })
  public async insertTask(@Req() request: any, @Body() task: CreateTaskDto
  ): Promise<Task> {
    const result = await this.taskSvc.insert(task);

    if (!result) {
      throw new HttpException(
        "Tarea no registrada",
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }

    return result;
  }

  @Put("/:id")
  public async updateTask(@Req() request: any, @Param("id", ParseIntPipe) id: number,
    @Body() task: UpdateTaskDto
  ): Promise<Task> {

    return this.taskSvc.update(id, task, request.user.id);
  }

  @Delete(':id')
  public async deleteTask(@Req() request: any, @Param("id", ParseIntPipe) id: number
  ): Promise<boolean> {

    try {
      await this.taskSvc.deleteTask(id,);
    } catch {
      throw new HttpException(
        "Task not Found",
        HttpStatus.NOT_FOUND
      );
    }

    return true;
  }
}