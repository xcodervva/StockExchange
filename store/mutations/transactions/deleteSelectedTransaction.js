import { removeTransactionLS } from '../../../helpers/localStorageWorkers/removeOneTransaction';

export const DELETE_SELECTED_TRANSACTION = (state, payload) => {
  const { ind: delKey, currentIndex } = payload;
  const { transactions } = state.budgets[currentIndex];
  transactions.splice(delKey, 1);
  state.budgets[currentIndex].transactions = transactions;
  removeTransactionLS(state.budgets, payload);
};
