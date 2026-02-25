import { Module } from "@nestjs/common";
import { TaskService } from "./task.service";
import { TaskController } from "./task.controller";
import { pgProvider } from "src/common/proviters/pg.proviter";

@Module({ 
    controllers: [TaskController],
    providers: [
        TaskService,
        ...pgProvider
    ]
})
export class TaskModule {}