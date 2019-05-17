import { Decimal } from 'decimal.js';
import { addtoLS } from '../../helpers/localStorageWorkers/addToLocalStorage';

export const CREATE_BUDGET = ({ budgets }, payload) => {
  const { currency, limit, name } = payload;
  const resultSingleBudget = {
    rem_budg: new Decimal(0.0).toFixed(2),
    avgSumm: new Decimal(0.0).toFixed(2),
    minSumm: new Decimal(0.0).toFixed(2),
    maxSumm: new Decimal(0.0).toFixed(2),
    currency,
    limit: new Decimal(limit).toFixed(2),
    name
  };
  budgets.push(resultSingleBudget);
  addtoLS(budgets);
};
