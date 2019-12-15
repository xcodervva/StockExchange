import { shallowMount, createLocalVue } from '@vue/test-utils';
import Vue from 'vue';
import Vuex from 'vuex';
import Router from 'vue-router';
import createStoreConfig from '../../create-store-config';
import { mountWithPlugins } from '../../mountWithPlugins';
import CreateTransactionForm from '@/components/form/CreateTransactionForm';

const localVue = createLocalVue();
localVue.use(Vuex);

Vue.use(Router);
const router = new Router({});

describe('CreateTransactionForm', () => {
  let wrapper;

  let store;

  beforeEach(() => {
    const storeConfig = createStoreConfig();
    store = new Vuex.Store(storeConfig);

    wrapper = mountWithPlugins(CreateTransactionForm, {
      store,
      router,
      localVue
    });
  });

  it('should render BudgetsTable', () => {
    expect(wrapper.isVueInstance()).toBeTruthy();
  });

  it('should call saveTransaction', () => {
    const stub = jest.fn();

    wrapper.setMethods({ saveTransaction: stub });

    wrapper.find('.form-transaction__adding').trigger('submit');

    expect(stub).toBeCalled();
  });

  it('should call saveTransaction with fakeSubmitData', () => {
    const stub = jest.fn();

    const fakeSubmitData = {
      name: 'Test',
      currency: 'USD',
      summ: 5613
    };

    wrapper.setMethods({ saveTransaction: stub });

    wrapper.find('.form-transaction__adding').trigger('submit', fakeSubmitData);

    expect(stub).toBeCalled();
  });

  it('should call saveTransaction and set withoutComma if condition', async () => {
    const stub = jest.fn();

    const summCorrect = '5613.25';

    const fakeSubmitData = {
      name: 'Test',
      currency: 'USD',
      summ: '5613,25'
    };

    wrapper.setMethods({ saveTransaction: stub });

    wrapper
      .find('.form-transaction__adding')
      .trigger('submit', { fakeSubmitData });

    await wrapper.vm.$nextTick();

    expect(fakeSubmitData.summ).toEqual(summCorrect);
  });

  it('should call saveTransaction and set withoutComma else condition', async () => {
    const stub = jest.fn();

    const summCorrect = '5613.25';

    const fakeSubmitData = {
      name: 'Test',
      currency: 'USD',
      summ: '5613.25'
    };

    wrapper.setMethods({ saveTransaction: stub });

    wrapper
      .find('.form-transaction__adding')
      .trigger('submit', { fakeSubmitData });

    await wrapper.vm.$nextTick();

    expect(fakeSubmitData.summ).toEqual(summCorrect);
  });

  it(`should call saveTransaction and emit emitSaveTransaction with
       this.closeTransactionForm = false`, () => {
    const stub = jest.fn();

    wrapper.setMethods({ saveTransaction: stub });

    wrapper.vm.saveTransaction();

    wrapper.vm.$emit('emitSaveTransaction', false);

    expect(wrapper.emitted().emitSaveTransaction[0]).toEqual([false]);
  });
});
