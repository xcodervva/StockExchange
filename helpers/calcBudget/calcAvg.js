import { Decimal } from 'decimal.js';

/**
 * calculate average
 * @param arr
 * @returns {string}
 */
export const calcAvg = arr => {
  if (arr.length) {
    const allSumm = arr
      .map(item => item.summ)
      .reduce((accumulator, curVal) => accumulator + curVal, 0);
    const result = allSumm / arr.length;
    return new Decimal(result).toFixed(2);
  }
  return new Decimal(0.0).toFixed(2);
};
