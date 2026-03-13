import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { JwtModule } from "@nestjs/jwt";
import { PrismaService } from "src/common/services/prisma.service";
import { UtilService } from "src/common/services/util.service";

@Module({
  controllers: [AuthController],
  providers: [AuthService, PrismaService, UtilService],
  imports: [
    JwtModule.register({
      secret: "secretKey",
    })
  ]
})
export class AuthModule {}