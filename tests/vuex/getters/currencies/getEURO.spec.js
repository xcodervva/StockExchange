import * as getters from '../../../../store/getters';
import createStoreConfig from '../../../create-store-config';

describe('test getEURO', () => {
  it('should return EURO value', () => {
    const expectedResult = '1.00';

    const { state } = createStoreConfig();

    expect(getters.getEURO(state)).toEqual(expectedResult);
  });
});
