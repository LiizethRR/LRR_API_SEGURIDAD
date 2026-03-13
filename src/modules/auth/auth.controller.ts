import { Body, Controller, Get, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";

@Controller("api/auth")
export class AuthController {

  constructor(private authSvc: AuthService) {}

  @Post("login")
  public async login(@Body() body: any) {

    const { username, password } = body;

    return await this.authSvc.login(username, password);
  }

  @Get("me")
  public getProfile() {
    return "perfil del usuario";
  }

}