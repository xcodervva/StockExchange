/**
 * format current Date by pattern 'YYYY-M-D'
 * incoming type: Date
 * returned type: String
 *
 * @returns 'YYYY-M-D'
 */
function formatDate() {
  const currentDate = new Date();
  let resultMonth = '';
  const currentMonth = currentDate.getMonth() + 1;
  if (currentMonth < 10) {
    resultMonth = '0' + currentMonth;
  } else {
    resultMonth = currentMonth;
  }
  const resultDay = currentDate.getDate();
  const resultYear = currentDate.getFullYear();
  const formatedDate = `${resultYear}-${resultMonth}-${resultDay}`;
  return formatedDate;
}

/**
 *
 * load data from api.exchangeratesapi.io
 * @param {*} { commit }
 * @param {*} payload
 */
export const loadData = async function({ commit }, payload) {
  let result = '';
  const date = formatDate();
  const corsString = 'https://cors-anywhere.herokuapp.com/';
  const reqString = `https://api.exchangeratesapi.io/${date}`;
  try {
    if (process.env.NODE_ENV === 'development') {
      result = await this.$axios.$get(`${corsString}${reqString}`, {
        mode: 'cors'
      });
    } else {
      result = await this.$axios.$get(`${reqString}`, {
        mode: 'cors'
      });
    }
  } catch (err) {
    // eslint-disable-next-line
    console.log(err);
  }
  const { GBP, RUB, USD } = result.rates;
  let hrResult = '';
  try {
    hrResult = await this.$axios.$get(
      `${corsString}https://banker.ua/marketindex/forex/eur-uah/`
    );
  } catch (err) {
    // eslint-disable-next-line
    console.error(err);
  }
  const parsedHryvnya = hrResult.match(/id="value2"([^>]+)autocomplete/g)[0];
  const HRV = parsedHryvnya
    .split(' ')[5]
    .match(/([0-9.]+)/)[0]
    .replace(/"/g, '');
  const EUR = 1;
  const currencies = {
    usbCurrency: USD,
    euroCurrency: EUR,
    gbpCurrency: GBP,
    rubCurrency: RUB,
    hrvCurrency: HRV
  };
  commit('LOAD_DATA', currencies);
};
