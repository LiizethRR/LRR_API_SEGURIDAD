import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, UseGuards } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { ApiOperation } from "@nestjs/swagger";
import { AuthGuard } from "src/common/guards/auth.guard";
import { request } from "express";

@Controller("api/auth")
export class AuthController {

  constructor(private authSvc: AuthService) {}

  @Post("login")
  @HttpCode(HttpStatus.OK)
 @ApiOperation({ summary:'Verifica las credencias'})
  public async login(@Body() body: any) {

    const { username, password } = body;

    return await this.authSvc.login(username, password);
  }

  @Get("me")
  @ApiOperation({summary: "Extrae "})
  //@UseGuards(AuthGuard)
  public getProfile(@Req()request:any) {
    const user = request(['user'])
    return "perfil del usuario";
  }

}