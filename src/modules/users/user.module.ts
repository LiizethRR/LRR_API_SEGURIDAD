import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { PrismaService } from '../../common/services/prisma.service';
import { UtilService } from 'src/common/services/util.service';
import { pgProvider } from 'src/common/proviters/pg.proviter';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || "secretKey",
    }),
  ],
  controllers: [UserController],
  providers: [UserService, PrismaService, UtilService,pgProvider[0], ...pgProvider, UtilService],
})
export class UserModule {}
