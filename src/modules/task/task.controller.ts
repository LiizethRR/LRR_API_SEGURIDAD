import { Body, Controller, Delete, Get, HttpCode, HttpException, HttpStatus, NotFoundException, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { TaskService } from "./task.service";
import { CreateTask } from "../auth/dto/create-tasl.dto";
import { CreateTaskDto } from "./dto/create.task-dto";
import { UpdateTaskDto } from "./dto/update.task.dto";


@Controller("api/task")
export class TaskController { 
    
    constructor( private taskSvc: TaskService){}

    @Get()
    public getTasks(): Promise<any>{
        return  this.taskSvc.getTask();
    }

    @Get(":id")
    @HttpCode(201)
    public async getTaskById(@Param("id", ParseIntPipe) id: number): Promise<any> {
        const result = await    this.taskSvc.getTaskById(id);
        
        console.log("Resultado", result);

        if(result == undefined)
           // throw new NotFoundException(`Tarea `)
        throw new HttpException(`Tarea con id ${id} no encontrado`, HttpStatus.NOT_FOUND)
        return result;
    }

    @Post()
    public insertTask(@Body() task: CreateTaskDto) {
        const result = this.taskSvc.insert(task)

        if(result == undefined)
            throw new HttpException("Tarea no registrada",HttpStatus.INTERNAL_SERVER_ERROR)
        return  result;
    }

    @Put("/:id")
    public updateTask(
        @Param("id", ParseIntPipe) id: number,
        @Body() task: UpdateTaskDto
    ) {
        return this.taskSvc.update(id, task);
    }

    @Delete(":id")
    public deleteTask(@Param("id", ParseIntPipe) id: number) {
        return this.taskSvc.delete(id);
    }
}