import { formatDate } from '@/helpers/formatDate';

describe('test formateDate', () => {
  it('should return correct value of date', () => {
    const assertionDate = formatDate('2019-11-06T08:34:19.296Z');

    expect(assertionDate).toEqual('2019-11-6');
  });
});
