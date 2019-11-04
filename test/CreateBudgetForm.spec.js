import { mountWithPlugins } from './mountWithPlugins';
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
});
