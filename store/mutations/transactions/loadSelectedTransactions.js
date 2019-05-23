import { receiveTransactionsFromLS } from '../../../helpers/localStorageWorkers/receiveTransactionsFromLS';

export const LOAD_SELECTED_TRANSACTONS = (state, payload) => {
  const transactionsArray = [];
  // state.budgets.forEach((item, ind) => {
  //   // eslint-disable-next-line
  // console.log("payload = ", payload);
  //   // eslint-disable-next-line
  // console.log("ind = ", ind);
  //   if (ind === Number(payload)) {
  //     // eslint-disable-next-line
  //     console.log("LOAD_SELECTED_TRANSACTONS", item.transactions);
  //     // transactionsArray = item.transactions;
  //     state.currentTransaction = [...item.transactions];
  //   }
  // });
  // state.currentTransaction = [...state.budgets[+payload].transactions];
  // eslint-disable-next-line
  console.log("transactionsArray = ", transactionsArray);
  // const [transactions] = transactionsArray;
  // state.currentTransaction = transactionsArray;
  receiveTransactionsFromLS(state.budgets, payload);
};
