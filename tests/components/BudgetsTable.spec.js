import { shallowMount, createLocalVue } from '@vue/test-utils';
import Vue from 'vue';
import Vuex from 'vuex';
import Router from 'vue-router';
import BudgetsTable from '@/components/budgetsTable/BudgetsTable.vue';
import _id from '@/pages/budgets/_id.vue';
import createStoreConfig from '../create-store-config';
import { mountWithPlugins } from '../mountWithPlugins';

const localVue = createLocalVue();
localVue.use(Vuex);

Vue.use(Router);
const router = new Router({});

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

  it('should call router and page not exists yet', () => {
    const wrapper = mountWithPlugins(BudgetsTable, { store, localVue, router });

    router.push('/budgets/0');

    expect(wrapper.find(_id).exists()).toBe(false);
  });

  it('should call router and route to budgetId page', () => {
    const wrapper = mountWithPlugins(BudgetsTable, {
      store,
      localVue,
      router
    });

    router.push('/budgets/0');

    wrapper.find('.name').trigger('click');

    const routerFullPath = wrapper.vm.$router.history.current.fullPath;

    expect(routerFullPath).toEqual('/budgets/budgets/0');
  });
});
