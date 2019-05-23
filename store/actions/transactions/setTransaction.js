import { calcMin } from '../../../helpers/calcMin';
import { calcMax } from '../../../helpers/calcMax';
import { calcAvg } from '../../../helpers/calcAvg';
import { calcRemainingBalance } from '../../../helpers/calcRemainingBalance';

export const setTransaction = ({ state, commit }, payload) => {
  commit('SET_SINGLE_TRANSACTION', payload);

  // eslint-disable-next-line
  // console.log(context);
  const index = Number(state.currentBudgetId);
  const { currency, summ } = payload;
  const { transactions } = state.budgets[index].transactions;
  // eslint-disable-next-line
  console.log("index = ", index);
  // eslint-disable-next-line
  console.log("currency = ", currency);
  const currentBudgetCurrency = state.budgets[index].currency;
  const currentBudgetLimit = state.budgets[index].limit;
  // eslint-disable-next-line
  console.log("currentBudgetCurrency = ", currentBudgetCurrency);
  // eslint-disable-next-line
  console.log("transactions = ", transactions);
  let minSumm = 0;
  let maxSumm = 0;
  let avgSumm = 0;
  let remBudget = 0;
  if (currentBudgetCurrency === currency) {
    minSumm = calcMin(transactions);
    maxSumm = calcMax(transactions);
    avgSumm = calcAvg(transactions);
    remBudget = calcRemainingBalance(currentBudgetLimit, summ);
  } else {
    //
  }
  state.budgets[index].minSumm = minSumm;
  state.budgets[index].maxSumm = maxSumm;
  state.budgets[index].avgSumm = avgSumm;
  state.budgets[index].remBudget = remBudget;
  state.budgets[index].transactions = [...transactions];
};
