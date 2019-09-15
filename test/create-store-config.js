import { Decimal } from 'decimal.js';
import * as actions from '../store/actions';
import * as getters from '../store/getters';
import * as mutations from '../store/mutations';

export default function createStoreConfig() {
  const state = {
    USD: new Decimal(0.0).toFixed(2),
    EURO: new Decimal(0.0).toFixed(2),
    GBP: new Decimal(0.0).toFixed(2),
    RUB: new Decimal(0.0).toFixed(2),
    HRV: new Decimal(0.0).toFixed(2),
    budgets: [],
    currentBudgetId: 0,
    currentTransactions: [],
    recalcTransactions: []
  };

  return {
    state,
    actions,
    mutations,
    getters
  };
}
