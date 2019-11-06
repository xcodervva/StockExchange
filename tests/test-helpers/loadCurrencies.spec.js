import { mock3Currencies } from '../helpers/mock3Currencies';

describe('test loadCurrencies', () => {
  it('should return 3 currencies: USD, GBP, RUB', () => {
    const expectedResult = {
      data: {
        rates: {
          GBP: 0.86113,
          RUB: 70.4334,
          USD: 1.1109
        }
      }
    };

    const mockFetch = mock3Currencies();

    expect(expectedResult).toEqual(mockFetch);
  });
});
