import { Module } from "@nestjs/common";
import { TaskService } from "./task.service";
import { TaskController } from "./task.controller";
import { pgProviter } from "src/common/proviters/pg.proviter";
import { mysqlProvider } from "src/common/proviters/mysql.provites";

@Module({ 
    controllers:[
        TaskController
        //TaskController
    ],
    providers:[
        TaskService, pgProviter[''], mysqlProvider[0]
    ]
})
export class TaskModule{}