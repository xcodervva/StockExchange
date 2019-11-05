import * as getters from '../../../../store/getters';
import createStoreConfig from '../../../create-store-config';

describe('test getUSD', () => {
  it('should return USD value', () => {
    const expectedResult = '1.11';

    const { state } = createStoreConfig();

    expect(getters.getUSD(state)).toEqual(expectedResult);
  });
});
