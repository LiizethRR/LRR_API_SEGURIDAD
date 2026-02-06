import { Controller, Get } from "@nestjs/common";
import { TaskService } from "./task.service";


@Controller("api/task")
export class TaskController { 

    constructor( private authSvc: TaskService){}
    @Get()
    public login(): string{
        return this.authSvc.login();
    }
    
}