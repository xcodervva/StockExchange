import * as mutations from '../../../store/mutations';
import createStoreConfig from '../../components/create-store-config';

describe('test currentBudgetId mutation', () => {
  it('should set currentBudgetId', () => {
    const currentBudgetIdValue = 1;

    const { state } = createStoreConfig();

    mutations.CURRENT_BUDGET_ID(state, currentBudgetIdValue);

    expect(state.currentBudgetId).toEqual(currentBudgetIdValue);
  });
});
