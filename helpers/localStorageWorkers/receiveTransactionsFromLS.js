export const receiveTransactionsFromLS = (budgets, ind) => {
  const BUDGETS_KEY = 'budgets';
  const transactions = budgets.filter(
    (item, index, arr) => arr.indexOf(item) === ind
  );
  if (process.browser) {
    if (localStorage.getItem(BUDGETS_KEY)) {
      Object.assign(
        transactions,
        JSON.parse(localStorage.getItem(BUDGETS_KEY))
      );
    }
  }
};
