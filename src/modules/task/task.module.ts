import { Module } from "@nestjs/common";
import { TaskService } from "./task.service";
import { TaskController } from "./task.controller";
import { pgProvider } from "src/common/proviters/pg.proviter";
import { PrismaService } from "../zprisma/prisma.service";

@Module({ 
    controllers: [TaskController],
    providers: [
        TaskService,
        pgProvider[0],
        ...pgProvider,
        PrismaService
    ]
})
export class TaskModule {}