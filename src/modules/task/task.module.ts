import { Module } from '@nestjs/common';
import { TaskService } from './task.service';
import { TaskController } from './task.controller';
import { pgProvider } from 'src/common/proviters/pg.proviter';
import { PrismaService } from '../../common/services/prisma.service';
import { UtilService } from 'src/common/services/util.service';
import { JwtModule } from '@nestjs/jwt';

@Module({
  controllers: [TaskController],
  providers: [TaskService, pgProvider[0], ...pgProvider, PrismaService, UtilService],
   imports: [
      JwtModule.register({
        secret: "secretKey",
      })
    ]
})
export class TaskModule {}
