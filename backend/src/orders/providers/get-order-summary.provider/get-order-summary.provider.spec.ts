import { Test, TestingModule } from '@nestjs/testing';
import { GetOrderSummaryProvider } from './get-order-summary.provider.js';

describe('GetOrderSummaryProvider', () => {
  let provider: GetOrderSummaryProvider;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GetOrderSummaryProvider],
    }).compile();

    provider = module.get<GetOrderSummaryProvider>(GetOrderSummaryProvider);
  });

  it('should be defined', () => {
    expect(provider).toBeDefined();
  });
});
