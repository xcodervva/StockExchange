import { shallowMount, createLocalVue } from '@vue/test-utils';
import Vuex from 'vuex';
import Budget from '@/components/Budget.vue';
import createStoreConfig from './create-store-config';

const localVue = createLocalVue();
localVue.use(Vuex);

const storeConfig = createStoreConfig();
const store = new Vuex.Store(storeConfig);

describe('Budget', () => {
  test('is a Vue instance', async () => {
    const wrapper = shallowMount(Budget, { store, localVue });
    expect(wrapper.isVueInstance()).toBeTruthy();
  });
});
