import { Module } from '@nestjs/common';
import { AcademicRecordsModule } from './academic-records/academic-records.module';
import { AppController } from './app.controller';

@Module({
  imports: [AcademicRecordsModule],
  controllers: [AppController],
})
export class AppModule {}
