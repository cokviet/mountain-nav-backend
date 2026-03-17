import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Landmark } from './entities/landmark.entity';
import { MapsService } from './maps.service';
import { MapsController } from './maps.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Landmark])], // Đăng ký Landmark entity
  controllers: [MapsController],
  providers: [MapsService],
})
export class MapsModule {}