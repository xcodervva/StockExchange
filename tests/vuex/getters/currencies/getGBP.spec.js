import * as getters from '../../../../store/getters';
import createStoreConfig from '../../../create-store-config';

describe('test getGPB', () => {
  it('should return GBP value', () => {
    const expectedResult = '0.86';

    const { state } = createStoreConfig();

    expect(getters.getGBP(state)).toEqual(expectedResult);
  });
});
