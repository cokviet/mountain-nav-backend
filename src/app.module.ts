import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MapsModule } from './maps/maps.module';
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'admin',
      password: 'your_strong_password_here', // Sửa lại mật khẩu của bạn tại đây
      database: 'mountain_nav',
      autoLoadEntities: true,
      synchronize: true, // Tự động tạo bảng khi khởi động (rất hữu ích khi dev)
    }),
    MapsModule,
  ],
})
export class AppModule {}