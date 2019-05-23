export const removeTransactionLS = (budgets, payload) => {
  // const { ind: delKey, currentIndex } = payload;
  // // eslint-disable-next-line
  // console.log("payload = ", payload);
  const BUDGETS_KEY = 'budgets';
  // budgets.forEach((item, ind) => {
  //   if (ind === Number(currentIndex)) {
  //     item.budgetName.transactions.splice(delKey, 1);
  //   }
  // });
  // eslint-disable-next-line
  //     console.log("removeTransactionLS = ", budgets);
  try {
    localStorage.setItem(BUDGETS_KEY, JSON.stringify(budgets));
  } catch (e) {
    // eslint-disable-next-line
        console.error(e);
  }
};
