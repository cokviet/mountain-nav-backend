import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Landmark } from './entities/landmark.entity';
import { CreateLandmarkDto } from './dto/create-landmark.dto';

@Injectable()
export class MapsService {
  constructor(
    @InjectRepository(Landmark)
    private landmarkRepo: Repository<Landmark>,
  ) {}

  async create(dto: CreateLandmarkDto) {
    const landmark = this.landmarkRepo.create({
      name: dto.name,
      altitude: dto.altitude,
      tags: dto.tags,
      location: {
        type: 'Point',
        coordinates: [dto.lng, dto.lat], // Lưu ý: PostGIS dùng [Kinh độ, Vĩ độ]
      },
    });
    return this.landmarkRepo.save(landmark);
  }

  async findNearby(lat: number, lng: number, radius: number) {
    return this.landmarkRepo
      .createQueryBuilder('landmark')
      .where(
        'ST_DWithin(landmark.location, ST_MakePoint(:lng, :lat)::geography, :radius)',
        { lng, lat, radius }
      )
      .getMany();
  }
}