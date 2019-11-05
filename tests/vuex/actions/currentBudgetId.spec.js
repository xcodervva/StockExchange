import { currentBudgetId } from '../../../store/actions';
import testAction from '../../helpers';
import createStoreConfig from '../../create-store-config';

describe('test currentBudgetId action', () => {
  it('should execute currentBudgetId', done => {
    const currentBudgetIdValue = 1;

    const { state } = createStoreConfig();

    testAction(
      currentBudgetId,
      null,
      state,
      [
        {
          type: 'CURRENT_BUDGET_ID',
          payload: currentBudgetIdValue
        }
      ],
      done
    );
  });
});
