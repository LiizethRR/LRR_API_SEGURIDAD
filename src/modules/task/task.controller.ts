import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { TaskService } from "./task.service";


@Controller("api/task")
export class TaskController { 

    constructor( private taskSvc: TaskService){}
    @Get()
    public login(): string{
        return this.taskSvc.getTask();
    }
    @Get(":id/:query")      //---------------------------
    public TaskById( @Param("id") id:string){
        return this.taskSvc.getTaskById(parseInt(id));
    }

//
    @Post()
    public insertTask(@Body() task: any){
        return this.taskSvc.insert({});

    }

//
    @Put("/id")
    public updateTask(@Param("id") id:string, @Body() task:any){
        return this.taskSvc.update(parseInt(id), task);
    }

 //
    @Delete(":id")
    public deleteTask(@Param("id") id:string){
        return this.taskSvc.delete(parseInt(id));
    }



    
}