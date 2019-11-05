import * as getters from '../../../store/getters';
import createStoreConfig from '../../create-store-config';

describe('test getCurrentBudgetId', () => {
  it('should return currentBudgetId', () => {
    const expectedResult = 1;

    const { state } = createStoreConfig();

    expect(getters.getCurrentBudgetId(state)).toEqual(expectedResult);
  });
});
