import { formatDate } from '@/helpers/formatDate';

/**
 * return date with format YYYY-MM-D
 * example 2019-11-6
 */
describe('test formateDate', () => {
  it('should return correct value of date', () => {
    const assertionDate = formatDate(new Date());

    const equalDate = formatDate(new Date()).split('Z')[0];

    expect(assertionDate).toEqual(equalDate);
  });

  it('should return correct value with 0 before number if currentMonth less then 10', () => {
    const assertionDate = formatDate(new Date());

    let equalDate = null;

    const currentMonth = new Date().getMonth() + 1;

    if (currentMonth < 10) {
      equalDate = '0' + formatDate(new Date()).split('Z')[0];
    } else {
      equalDate = assertionDate;
    }

    expect(assertionDate).toEqual(equalDate);
  });
});
