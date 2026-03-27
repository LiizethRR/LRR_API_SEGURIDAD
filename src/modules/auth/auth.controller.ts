import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, UseGuards } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { ApiOperation } from "@nestjs/swagger";
import { AuthGuard } from "src/common/guards/auth.guard";
import express from "express";
import { AuthDto } from "./dto/auth.dto";
import { AppException } from "src/common/exception/app.exception";

@Controller("api/auth")
export class AuthController {
  utilScv: any;

  constructor(private authSvc: AuthService) { }

  @Post("login")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verifica las credencias' })
  public async login(@Body() body: any) {

    const { username, password } = body;


    const jwt = await this.utilScv.generateJWT(payload, "1h");
    return {
      access_token: jwt,
      refresh_token: this.refreshToken
    };
  }

  @Get("me")
  @ApiOperation({ summary: "Extrae " })
  //@UseGuards(AuthGuard)
  public getProfile(@Req() request: any) {
    const user = request(['user'])
    return "perfil del usuario";
  }

  @Post("refresh")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Renueva el token de acceso" })
  public async refreshToken(@Body() body: any) {
    //Obtener el usuario en sesión

    const userSession = express.request['user'];
    const user = await this.authSvc.lgetUserById(userSession.id);
    if (!user || !user.hash) throw new AppException('Acceso denegado', HttpStatus.FORBIDDEN, '0'); {

      //Comparar el token recibido con el token de refresco almacenado en la base de datos
      if (userSession.hash !== user.hash) throw new AppException('Token de refresco inválido', HttpStatus.FORBIDDEN, '0');

      //Si el token es válido, generar un nuevo token de acceso

      return {
        access_token: '',
        refresh_token: ''
      };

    }
  }


  @Post("logout")
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(AuthGuard)
  public async logout(@Req() request: express.Request) {

    const session = request['user'];
    const user = await this.authSvc.updateHash(session.id, null);
    await this.authSvc.updateHash(session.id);

    return user;
  }

}