export const LOAD_DATA = (state, payload) => {
  const {
    usbCurrency,
    euroCurrency,
    gbpCurrency,
    rubCurrency,
    hrvCurrency
  } = payload;
  state.usbCurrency = usbCurrency;
  state.euroCurrency = euroCurrency;
  state.gbpCurrency = gbpCurrency;
  state.rubCurrency = rubCurrency;
  state.hrvCurrency = hrvCurrency;
};
