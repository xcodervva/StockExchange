import * as getters from '../../../store/getters';
import createStoreConfig from '../../components/create-store-config';

describe('test getAllTransactions', () => {
  it('should return all transactions', () => {
    const expectedResult = [
      {
        currency: 'RUB',
        name: 'Buy CounterStrike game',
        summ: 1254.68
      }
    ];

    const { state } = createStoreConfig();

    expect(getters.getAllTransactions(state)).toEqual(expectedResult);
  });
});
