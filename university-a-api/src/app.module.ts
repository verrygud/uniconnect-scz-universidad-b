import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { InternshipsModule } from './internships/internships.module';
import { StudentsModule } from './students/students.module';

@Module({
  imports: [
    // Conexión a PostgreSQL (los valores coinciden con docker-compose.yml)
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST ?? 'localhost',
      port: Number(process.env.DB_PORT ?? 5437),
      username: process.env.DB_USER ?? 'postgres',
      password: process.env.DB_PASSWORD ?? 'postgres',
      database: process.env.DB_NAME ?? 'universidad_a',
      autoLoadEntities: true,
      synchronize: true, // crea/actualiza las tablas automáticamente (solo desarrollo)
    }),
    StudentsModule,
    InternshipsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
