import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { Product } from '../product.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GetDateRang } from '../../dashboard/providers/get-date-rang.js';
import { dateRangeQuery } from '../../dashboard/dtos/order-summary-query.dto.js';
import { TopSaleProduct } from '../interfaces/top-salep-product.interface.js';

@Injectable()
export class GetTopSaleProductProvider {
  private readonly logger = new Logger(GetTopSaleProductProvider.name);

  constructor(
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
    private readonly getDateRangProvider: GetDateRang,
  ) {}

  public async getTopSaleProducts(
    query: dateRangeQuery,
    limit: number = 5,
  ): Promise<TopSaleProduct[]> {
    try {
      const { currentStart, currentEnd } =
        this.getDateRangProvider.getDateRang(query);

      const result: TopSaleProduct[] = await this.productRepo.query(
        `
          SELECT
              prd.id AS "productId", prd."productName",
              SUM(ordi.quantity)::int AS sold,
              SUM(ordi."subtotal")::float AS revenue,
              prd."stockQty",
              prd."imageUrl"
          FROM products prd
          INNER JOIN order_items ordi
              ON prd.id = ordi."productId"
          INNER JOIN orders ord
              ON ord."orderId" = ordi."orderId"
          WHERE ord."createdAt" >= $1
            AND ord."createdAt" <= $2
          GROUP BY
              prd.id,
              prd."productName",
              prd."stockQty"
          ORDER BY sold DESC
          LIMIT $3;
        `,
        [currentStart, currentEnd, limit],
      );

      console.log('hit get top sale', result);
      return result;
    } catch (error) {
      console.log(error)
      throw new InternalServerErrorException(
        'Failed to retrieve top sale products',
      );
    }
  }
}
