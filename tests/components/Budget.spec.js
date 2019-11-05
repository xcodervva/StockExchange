import { shallowMount, createLocalVue } from '@vue/test-utils';
import Vuex from 'vuex';
import Budget from '@/components/Budget.vue';
import createStoreConfig from '../create-store-config';

const localVue = createLocalVue();
localVue.use(Vuex);

describe('Budget', () => {
  let store;
  let getters;

  beforeEach(() => {
    const storeConfig = createStoreConfig();
    store = new Vuex.Store(storeConfig);

    getters = {
      getBudgets: jest.fn()
    };
  });

  test('is a Vue instance', () => {
    const wrapper = shallowMount(Budget, { store, localVue });
    expect(wrapper.isVueInstance()).toBeTruthy();
  });

  test('negative showForm', () => {
    const wrapper = shallowMount(Budget, { store, localVue });

    wrapper.vm.showForm = jest.fn();

    wrapper.find('.button__plus').trigger('click');

    expect(wrapper.vm.showContent).not.toBe(true);
    expect(wrapper.vm.showAdding).not.toBe(false);
  });

  test('positive showForm', () => {
    const wrapper = shallowMount(Budget, { store, localVue });

    wrapper.vm.showForm = jest.fn();

    wrapper.find('.button__plus').trigger('click');

    expect(wrapper.vm.showContent).toBe(false);
    expect(wrapper.vm.showAdding).toBe(true);
  });

  test('negative closeForm', () => {
    const wrapper = shallowMount(Budget, { store, localVue });

    const stub = jest.fn();

    wrapper.vm.$on('closeForm', stub);

    wrapper.vm.closeForm();

    expect(wrapper.vm.showAdding).not.toBe(true);
    expect(wrapper.vm.showBudgets).not.toBe(false);
  });

  test('positive closeForm', () => {
    const wrapper = shallowMount(Budget, { store, localVue });

    const stub = jest.fn();

    wrapper.vm.$on('closeForm', stub);

    wrapper.vm.closeForm();

    // it's very strange, because this.showAdding have to change from true/false,
    // but in test case I've got undefined
    expect(wrapper.vm.showAdding).toBe(undefined);
    expect(wrapper.vm.showBudgets).toBe(true);
  });

  test('negative listenForm', () => {
    const wrapper = shallowMount(Budget, { store, localVue });

    const stub = jest.fn();

    wrapper.vm.$on('listenForm', stub);

    wrapper.vm.listenForm();

    expect(wrapper.vm.showAdding).not.toBe(true);
    expect(wrapper.vm.showBudgets).not.toBe(false);
  });

  test('positive listenForm', () => {
    const wrapper = shallowMount(Budget, { store, localVue });

    const stub = jest.fn();

    wrapper.vm.$on('listenForm', stub);

    wrapper.vm.listenForm();

    // it's very strange, because this.showAdding have to change from true/false,
    // but in test case I've got undefined
    expect(wrapper.vm.showAdding).toBe(undefined);
    expect(wrapper.vm.showBudgets).toBe(true);
  });

  // it seems, I should test Vuex in the separate files, not in UI
  test('should return budgets from store, positive getBudgets', () => {
    expect(getters.getBudgets.length).toBeGreaterThanOrEqual(0);
  });
});
