import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');

  // Validación global: aplica los decoradores de los DTO (class-validator)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // elimina campos que no están en el DTO
      forbidNonWhitelisted: true, // y responde 400 si mandan campos extra
      stopAtFirstError: true, // un solo mensaje de error por campo
      transform: true, // convierte "80" (texto) a 80 (número) en los query params
    }),
  );

  await app.listen(process.env.PORT ?? 3001);

  console.log('Universidad A API iniciada');
  console.log(await app.getUrl());
}
bootstrap();
