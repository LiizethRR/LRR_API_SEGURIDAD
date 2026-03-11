import { Controller, Get, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";


@Controller("api/auth")
export class AuthController { 

    constructor( private authSvc: AuthService){}
    @Post()
    public login(): string{
        return this.authSvc.login();
    }

    @Get("me")
    @ApiOpetation({ summary : "Extrae el ID del usuario desde el token y busca la infomación"})
    public getProfile(){

    }
     public resfreshToken(){

    }
    public logout(){

    }
    
}

function ApiOpetation(arg0: { summary: string; }): (target: AuthController, propertyKey: "getProfile", descriptor: TypedPropertyDescriptor<() => void>) => void | TypedPropertyDescriptor<() => void> {
    throw new Error("Function not implemented.");
}
