import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { TaskService } from "./task.service";
import { CreateTask } from "../auth/dto/create-tasl.dto";


@Controller("api/task")
export class TaskController { 
    
    constructor( private taskSvc: TaskService){}

    @Get()
    public getTasks(): Promise<any>{
        return await this.taskSvc.getTask();
    }

    @Get(":id")
    public async getTaskById(@Param("id", ParseIntPipe) id: number): Promise<any> {
        return await this.taskSvc.getTaskById(id);
    }

    @Post()
    public insertTask(@Body() task: CreateTask): any {
        return this.taskSvc.insert(task);
    }

    @Put(":id")
    public updateTask(
        @Param("id", ParseIntPipe) id: number,
        @Body() task: any
    ) {
        return this.taskSvc.update(id, task);
    }

    @Delete(":id")
    public deleteTask(@Param("id", ParseIntPipe) id: number) {
        return this.taskSvc.delete(id);
    }
}