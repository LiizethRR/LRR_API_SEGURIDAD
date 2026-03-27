export declare class TaskService {
    private db;
    constructor(db: any);
    private task;
    getTask(): Promise<any>;
    getTaskById(id: number): any;
    insert(task: any): string;
    update(id: number, task: any): any[];
    delete(id: number): string;
}
