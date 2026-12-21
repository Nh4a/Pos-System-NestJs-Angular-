import { forwardRef, Module } from '@nestjs/common';
import { ProductController } from './product.controller.js';
import { ProductService } from './providers/product.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './product.entity.js';
import { ConfigModule } from '@nestjs/config';
import cloudinaryConfig from '../config/cloudinary.config.js';
import { ImageUploadsModule } from '../image-uploads/image-uploads.module.js';
import { CategoriesModule } from '../categories/categories.module.js';
import { GetTopSaleProductProvider } from './providers/get-top-sale-product.provider.js';
import { DashboardModule } from '../dashboard/dashboard.module.js';

@Module({
  controllers: [ProductController],
  providers: [ProductService, GetTopSaleProductProvider],
  imports: [
    TypeOrmModule.forFeature([Product]),
    ConfigModule.forFeature(cloudinaryConfig),
    ImageUploadsModule,
    CategoriesModule,
    forwardRef(() => DashboardModule),
  ],
  exports: [ProductService, GetTopSaleProductProvider],
})
export class ProductModule {}
