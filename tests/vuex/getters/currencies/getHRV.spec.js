import * as getters from '../../../../store/getters';
import createStoreConfig from '../../../create-store-config';

describe('test getHRV', () => {
  it('should return HRV value', () => {
    const expectedResult = '28.16';

    const { state } = createStoreConfig();

    expect(getters.getHRV(state)).toEqual(expectedResult);
  });
});
