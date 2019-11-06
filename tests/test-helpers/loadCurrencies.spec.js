import { mock3Currencies } from '../helpers/mock3Currencies';
import { mockHRV } from '../helpers/mockHRV';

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

  it('should return HRV currency', () => {
    const expectedResult = {
      HRV: 28.16
    };

    const mockFetch = mockHRV();

    expect(expectedResult).toEqual(mockFetch);
  });
});
