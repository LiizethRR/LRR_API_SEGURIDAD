import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { TaskModule } from './modules/task/task.module';
import { UserModule } from './modules/users/user.module';
@Module({
  imports: [
    AuthModule,
    TaskModule,
    UserModule
  ],

//generar un modulo: 
})
export class AppModule {}
