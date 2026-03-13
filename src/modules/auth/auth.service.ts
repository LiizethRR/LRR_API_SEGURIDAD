import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PrismaService } from "src/common/services/prisma.service";
import { UtilService } from "src/common/services/util.service";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthService {

  constructor(
    private prisma: PrismaService,
    private utilSvc: UtilService,
    private jwtSvc: JwtService
  ) {}

  public async login(username: string, password: string) {

    // 1️⃣ buscar usuario
    const user = await this.prisma.user.findUnique({
      where: { username }
    });

    // 2️⃣ si no existe
    if (!user) {
      throw new UnauthorizedException("Usuario no existe");
    }

    // 3️⃣ verificar contraseña
    const validPassword = await this.utilSvc.checkPassword(
      password,
      user.password
    );

    if (!validPassword) {
      throw new UnauthorizedException("Contraseña incorrecta");
    }

    // 4️⃣ generar payload
    const payload = {
      id: user.id,
      name: user.name,
      lastname: user.lastname,
      username: user.username
    };

    // 5️⃣ access token (60 segundos)
    const accessToken = this.jwtSvc.sign(payload, {
      expiresIn: "60s"
    });

    // 6️⃣ refresh token (7 días)
    const refreshToken = this.jwtSvc.sign(payload, {
      expiresIn: "7d"
    });

    // 7️⃣ guardar refresh token
    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        refresh_token: refreshToken
      }
    });

    // 8️⃣ retornar tokens
    return {
      access_token: accessToken,
      refresh_token: refreshToken
    };
  }

}