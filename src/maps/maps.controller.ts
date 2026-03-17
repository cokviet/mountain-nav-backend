import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { MapsService } from './maps.service';
import { CreateLandmarkDto } from './dto/create-landmark.dto';

@Controller('maps')
export class MapsController {
  constructor(private readonly mapsService: MapsService) {}

  @Post('ghim-moc')
  create(@Body() createLandmarkDto: CreateLandmarkDto) {
    return this.mapsService.create(createLandmarkDto);
  }

  @Get('tim-quanh-day')
  findNearby(
    @Query('lat') lat: number,
    @Query('lng') lng: number,
    @Query('radius') radius: number,
  ) {
    return this.mapsService.findNearby(+lat, +lng, +radius);
  }
}