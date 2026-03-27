import { IsNotEmpty } from "class-validator";


export class CreateTask{
    @IsNotEmpty()
    name: string;

    description: string;
    
    priority: string;
}