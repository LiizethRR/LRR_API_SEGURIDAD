import { TaskService } from "./task.service";
import { CreateTask } from "../auth/dto/create-tasl.dto";
export declare class TaskController {
    private taskSvc;
    constructor(taskSvc: TaskService);
    getTasks(): Promise<any>;
    getTaskById(id: number): Promise<any>;
    insertTask(task: CreateTask): any;
    updateTask(id: number, task: any): any[];
    deleteTask(id: number): string;
}
