import { Decimal } from 'decimal.js';
import * as actions from '../../store/actions';
import * as getters from '../../store/getters';
import * as mutations from '../../store/mutations';

export default function createStoreConfig() {
  const state = {
    USD: new Decimal(1.11).toFixed(2),
    EURO: new Decimal(1.0).toFixed(2),
    GBP: new Decimal(0.86).toFixed(2),
    RUB: new Decimal(71.08).toFixed(2),
    HRV: new Decimal(28.16).toFixed(2),
    budgets: [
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
    ],
    currentBudgetId: 1,
    currentTransactions: [
      {
        currency: 'RUB',
        name: 'Buy CounterStrike game',
        summ: 1254.68
      }
    ],
    recalcTransactions: []
  };

  return {
    state,
    actions,
    mutations,
    getters
  };
}
