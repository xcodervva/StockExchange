const converter = (budgetCurrency, transCurrency, transSumm, rates) => {
  let convertedSumm;
  if (budgetCurrency === 'RUB' && transCurrency === 'USD') {
    convertedSumm = transSumm * rates.rub;
  }
  return convertedSumm;
};

export default converter;
