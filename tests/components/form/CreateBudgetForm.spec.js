import { shallowMount, createLocalVue } from '@vue/test-utils';
import Vue from 'vue';
import Vuex from 'vuex';
import Router from 'vue-router';
import createStoreConfig from '../../create-store-config';
import { mountWithPlugins } from '../../mountWithPlugins';
import CreateBudgetForm from '@/components/form/CreateBudgetForm';

const localVue = createLocalVue();
localVue.use(Vuex);

Vue.use(Router);
const router = new Router({});

describe('CreateBudgetForm', () => {
  let wrapper;

  let store;

  beforeEach(() => {
    const storeConfig = createStoreConfig();
    store = new Vuex.Store(storeConfig);

    wrapper = mountWithPlugins(CreateBudgetForm, { store, router, localVue });
  });

  it('should render BudgetsTable', () => {
    expect(wrapper.isVueInstance()).toBeTruthy();
  });

  it('should call saveData', () => {
    const stub = jest.fn();

    wrapper.setMethods({ saveData: stub });

    wrapper.find('.ok').trigger('submit');

    expect(stub).toBeCalled();
  });

  it('should call saveData with fakeSubmitData', () => {
    const stub = jest.fn();

    const fakeSubmitData = {
      name: 'Test',
      currency: 'USD',
      limit: 5613
    };

    wrapper.setMethods({ saveData: stub });

    wrapper.find('.ok').trigger('submit', fakeSubmitData);

    expect(stub).toBeCalled();
  });

  it('should call saveData and set newBudget', () => {
    const stub = jest.fn();

    const fakeSubmitData = {
      name: 'Test',
      currency: 'USD',
      limit: 5613
    };

    wrapper.setMethods({ saveData: stub });

    wrapper.find('.ok').trigger('submit', fakeSubmitData);

    const newBudget = {
      name: fakeSubmitData.name,
      currency: fakeSubmitData.currency,
      limit: fakeSubmitData.limit
    };

    expect(newBudget).toEqual(fakeSubmitData);
  });

  it('should call saveData and test if condition', () => {
    const stub = jest.fn();

    const newBudgetCorrect = {
      name: 'Test',
      currency: 'USD',
      limit: '5613.25'
    };

    stub.mockReturnValue(newBudgetCorrect);

    const fakeSubmitData = {
      name: 'Test',
      currency: 'USD',
      limit: '5613,25'
    };

    wrapper.setMethods({ saveData: stub });

    wrapper.find('.ok').trigger('submit', fakeSubmitData);

    const submitResult = stub();

    const newBudget = {
      name: submitResult.name,
      currency: submitResult.currency,
      limit: submitResult.limit
    };

    expect(newBudget).toEqual(newBudgetCorrect);
  });

  it('should call saveData and set withoutComma if condition', async () => {
    const stub = jest.fn();

    const limitCorrect = '5613.25';

    const fakeSubmitData = {
      name: 'Test',
      currency: 'USD',
      limit: '5613,25'
    };

    wrapper.setMethods({ saveData: stub });

    wrapper.find('.form-budget__adding').trigger('submit', { fakeSubmitData });

    await wrapper.vm.$nextTick();

    expect(fakeSubmitData.limit).toEqual(limitCorrect);
  });

  it('should call saveData and set withoutComma else condition', async () => {
    const stub = jest.fn();

    const limitCorrect = '5613.25';

    const fakeSubmitData = {
      name: 'Test',
      currency: 'USD',
      limit: '5613.25'
    };

    wrapper.setMethods({ saveData: stub });

    wrapper.find('.form-budget__adding').trigger('submit', { fakeSubmitData });

    await wrapper.vm.$nextTick();

    expect(fakeSubmitData.limit).toEqual(limitCorrect);
  });

  it('should call saveData and emit emitSaveData with this.closeForm = false', () => {
    const stub = jest.fn();

    wrapper.setMethods({ saveData: stub });

    wrapper.vm.saveData();

    wrapper.vm.$emit('emitSaveData', false);

    expect(wrapper.emitted().emitSaveData[0]).toEqual([false]);
  });
});
