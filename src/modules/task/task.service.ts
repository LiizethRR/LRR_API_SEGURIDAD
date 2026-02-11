import { Injectable } from "@nestjs/common";

@Injectable()
export class TaskService{

    private task: any[] = [];

    public getTask(): any[]{
        return this.task;
    }  

    public getTaskById(id: number): any{
        var task = this.task.find((t)=> task.id == id)
        return task;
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