import { receiveFromLS } from '../../helpers/localStorageWorkers/receiveFromLocalStorage';

export const RECEIVE_BUDGETS = ({ budgets }, payload) => {
  receiveFromLS(budgets);
};
