import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';
import * as GeoJSON from 'geojson'; // Import namespace

@Entity('landmarks')
export class Landmark {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({
    type: 'geography',
    spatialFeatureType: 'Point',
    srid: 4326,
  })
  @Index({ spatial: true })
  location: GeoJSON.Point; // Sử dụng GeoJSON.Point

  @Column('float', { nullable: true })
  altitude: number;

  @Column('simple-array', { nullable: true })
  tags: string[];

  @Column({ default: 'pending' })
  status: string;
}