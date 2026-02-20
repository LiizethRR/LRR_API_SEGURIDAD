import { Inject, Injectable } from "@nestjs/common";
import { Connection } from "mysql2";

@Injectable()
export class TaskService{
     constructor(
        @Inject('MYSQL_CONNECTION') private db:<any>){}

    private task: any[] = [];

    public async getTask(): Promise<any>{
        const query = 'SELECT * FROM tasks';
        const [result]: any = await this.db.query(query);
        return this.task;
    }  

    public getTaskById(id: number): any{
        const query = 'SELECT * FROM task WHERE id = '${id}'';
        const result = await this.db.query(query);
    }
    
    public insert(task: any): string{
        var id = this.task.length + 1 ;
        this.task.push({
            ...task,
            id
        })

        task.id = id;
        return task
    }

    public update(id: number,task: any){
        const taskUpdated = this.task.map( t => {
            if (t.id == id){
                    if(task.name) t.name = task.name;
                    if(task.description) t.description = task.description;
                    if(task.priority) t.priority;

                    return t;
                }
                return t;
        });
        return taskUpdated;
    }

    public delete(id:number): string{
        const array = this.task.filter (t => t.id! = id);
        this.task = array;

        return "Task Deleted"
    }
}