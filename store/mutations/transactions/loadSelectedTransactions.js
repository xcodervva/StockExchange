export const LOAD_SELECTED_TRANSACTONS = (state, payload) => {
  const index = Number(payload);
  state.currentTransactions = [...state.budgets[index].transactions];
};
