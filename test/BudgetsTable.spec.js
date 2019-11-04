import { shallowMount, createLocalVue } from '@vue/test-utils';
import Vuex from 'vuex';
import BudgetsTable from '@/components/budgetsTable/BudgetsTable.vue';
import createStoreConfig from './create-store-config';

const localVue = createLocalVue();
localVue.use(Vuex);

describe('BudgetsTable', () => {
  let store;

  beforeEach(() => {
    const storeConfig = createStoreConfig();
    store = new Vuex.Store(storeConfig);
  });

  it('should render BudgetsTable', () => {
    const wrapper = shallowMount(BudgetsTable, { store, localVue });
    expect(wrapper.isVueInstance()).toBeTruthy();
  });

  it('should return headArray with 8 elements', () => {
    const wrapper = shallowMount(BudgetsTable, { store, localVue });
    // access to data in component through vm.$data
    expect(wrapper.vm.$data.headArray).toHaveLength(8);
  });

  it('should call erase', () => {
    const wrapper = shallowMount(BudgetsTable, { store, localVue });

    wrapper.vm.erase = jest.fn();

    wrapper.find('.erase').trigger('click');

    expect(wrapper.vm.erase).toBeCalled();
  });
});
