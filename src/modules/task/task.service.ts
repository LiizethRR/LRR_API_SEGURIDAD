import { Inject, Injectable } from '@nestjs/common';
import { Client } from 'pg';
import { CreateTaskDto } from './dto/create.task-dto';

@Injectable()
export class TaskService {
    constructor(
        @Inject('POSTGRES_CONNECTION')
        private readonly db: Client
    ) { }

    private task: any[] = [];

    public async getTask(): Promise<any> {
        const query = 'SELECT * FROM tasks';
        const [result]: any = await this.db.query(query);
        return result;
    }

    public async getTaskById(id: number): Promise<any> {
        const query = 'SELECT * FROM tasks WHERE id = ?';
        const result = await this.db.query(query);
        return result.rows;
    }

    public async insert(task: CreateTaskDto): Promise<any> {
        //Agregar query
        const sql = `
        INSERT INTO tasks(name, description, priority, user_id)
        VALUES($1, $2, $3, $4)
        RETURNING id`;

        const result = await this.db.query(sql, [
            task.name,
            task.description,
            task.priority,
            task.user_id
        ]);

        const insertId = result.rows[0].id;

        console.log(sql)

        const row = await this.getTaskById(insertId);
        return row;
    }

    public async update(id: number, taskUpdate: any): Promise<any> {
        const task = await this.getTaskById(id);

        task.name = taskUpdate.name ? taskUpdate.name : task.name;
        task.description = taskUpdate.description ?? task.description;
        task.priority = taskUpdate.priority ?? task.priority;

        //Convertiri iel objeto a un SET
        // {name : 'abc'}

        const sets = Object.keys(taskUpdate)
        .map(key => `${key}= ' ${ taskUpdate[key]}'`).join('');
        //git commit -a -m " fix: CRUD a base de datos POSTGRES (list, listById, insert))"
        
    }

    public delete(id: number): string {
        const array = this.task.filter((t) => (t.id! = id));
        this.task = array;

        return 'Task Deleted';
    }
}
