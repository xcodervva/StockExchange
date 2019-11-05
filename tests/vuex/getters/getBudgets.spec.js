import * as getters from '../../../store/getters';
import createStoreConfig from '../../components/create-store-config';

describe('test getBudgets', () => {
  it('should return budgets', () => {
    const expectedResult = [
      {
        avgSumm: '0.00',
        currency: 'USD',
        limit: '6543.00',
        maxSumm: '0.00',
        minSumm: '0.00',
        name: 'games',
        remBudget: '0.00'
      },
      {
        avgSumm: '0.00',
        currency: 'EUR',
        limit: '2289.14',
        maxSumm: '0.00',
        minSumm: '0.00',
        name: 'habbits',
        remBudget: '0.00'
      }
    ];

    const { state } = createStoreConfig();

    expect(getters.getBudgets(state)).toEqual(expectedResult);
  });
});
