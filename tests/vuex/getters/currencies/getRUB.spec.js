import * as getters from '../../../../store/getters';
import createStoreConfig from '../../../create-store-config';

describe('test getRUB', () => {
  it('should return RUB value', () => {
    const expectedResult = '71.08';

    const { state } = createStoreConfig();

    expect(getters.getRUB(state)).toEqual(expectedResult);
  });
});
