import { calcRemainingBalance } from '@/helpers/calcBudget/calcRemainingBalance';

describe('test calcRemainingBalance', () => {
  it('should return correct remaining balance, positive', () => {
    const expectedResult = '9870.81';

    const mockLimit = 9999.78;

    const mockCurrentTransaction = 128.97;

    const result = calcRemainingBalance(mockLimit, mockCurrentTransaction);

    expect(result).toEqual(expectedResult);
  });

  it('should return -1 remaining balance, positive', () => {
    const expectedResult = '-1';

    const mockLimit = 9999.78;

    const mockCurrentTransaction = 10000.97;

    const result = calcRemainingBalance(mockLimit, mockCurrentTransaction);

    expect(result).toEqual(expectedResult);
  });
});
