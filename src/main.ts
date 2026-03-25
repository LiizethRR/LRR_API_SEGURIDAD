import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AllExceptionFilter } from './common/filters/http-exceptio.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //Pipe para realizar la validación de forma global
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }));

  //uso de filtros
  app.useGlobalFilters(new AllExceptionFilter());

  //Configuración de swagger
  const config = new DocumentBuilder()
    .setTitle('API de Tareas')
    .setDescription('API para la gestión de tareas')
    .setVersion('1.0')
    .addServer('http://localhost:3000', 'Servidor local')
    .addServer('http://dominio.com', 'Servidor de producción')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT ?? 3000);

}
bootstrap();

//@@ -15,4 +32,6 @@ bootstrap();

//? MYSQL
//! npm i mysql2
//! npm i @types/mysql
//! npm i @types/mysql

//! npm i @nestjs/swagger