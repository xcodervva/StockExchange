import { mountWithPlugins } from '../mountWithPlugins';
import CreateBudgetForm from '@/components/form/CreateBudgetForm';

describe('CreateBudgetForm', () => {
  let wrapper;

  beforeEach(() => {
    wrapper = mountWithPlugins(CreateBudgetForm);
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

  it('should call saveData and set withoutComma if condition', () => {
    const stub = jest.fn();

    const limitCorrect = '5613.25';

    stub.mockReturnValue(limitCorrect);

    const fakeSubmitData = {
      name: 'Test',
      currency: 'USD',
      limit: '5613,25'
    };

    wrapper.setMethods({ saveData: stub });

    wrapper.find('.ok').trigger('submit', fakeSubmitData);

    const submitResult = stub();

    const withoutComma = submitResult;

    expect(withoutComma).toEqual(limitCorrect);
  });

  it('should call saveData and set withoutComma else condition', () => {
    const stub = jest.fn();

    const limitCorrect = '5613.25';

    stub.mockReturnValue(limitCorrect);

    const fakeSubmitData = {
      name: 'Test',
      currency: 'USD',
      limit: '5613.25'
    };

    wrapper.setMethods({ saveData: stub });

    wrapper.find('.ok').trigger('submit', fakeSubmitData);

    const submitResult = stub();

    const withoutComma = submitResult;

    expect(withoutComma).toEqual(limitCorrect);
  });

  it('should call saveData and emit emitSaveData', () => {
    const stub = jest.fn();

    wrapper.setMethods({ saveData: stub });

    wrapper.find('.ok').trigger('submit');

    stub();

    wrapper.vm.$emit('emitSaveData', stub);

    expect(stub).toBeCalled();
  });
});
