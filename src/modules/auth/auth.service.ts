import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PrismaService } from "src/common/services/prisma.service";
import { UtilService } from "src/common/services/util.service";
import { JwtService } from "@nestjs/jwt";
import { User } from "../users/entities/users.entities";

@Injectable()
export class AuthService {
  refreshToken(refresh_token: any) {
    throw new Error("Method not implemented.");
  }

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
      expiresIn: "1h"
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

   public async lgetUserById(id: number) {
    return this.prisma.user.findFirst({
      where: { id }
    });
    }

     public async updateHash(user_id: number, hash: string): Promise<User> {
      return await this.prisma.user.update({
        where: { id: user_id },
        data: { hash }
      });
    }
  }