import { Injectable } from "@nestjs/common";
import * as bcrypt from "bcrypt";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class UtilService {

  constructor(private jwtSvc: JwtService) {}

  public async hash(txt: string): Promise<string> {
    return await bcrypt.hash(txt, 10);
  }

  public async checkPassword(
    password: string,
    encryptedPassword: string
  ): Promise<boolean> {
    return await bcrypt.compare(password, encryptedPassword);
  }

  public async generateJWT(payload: any, expiresIn: number = 60): Promise<string> {
  return await this.jwtSvc.signAsync(payload, {
    secret: process.env.JWT_SECRET || "secretKey",
    expiresIn,
  });
}

  getPayload(token: string) {
    return this.jwtSvc.decode(token);
  }
}