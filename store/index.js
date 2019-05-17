import Vue from 'vue';
import Vuex from 'vuex';
import { Decimal } from 'decimal.js';
import * as actions from './actions';
import * as getters from './getters';
import * as mutations from './mutations';

Vue.use(Vuex);

const state = () => ({
  usbCurrency: new Decimal(0.0).toFixed(2),
  euroCurrency: new Decimal(0.0).toFixed(2),
  gbpCurrency: new Decimal(0.0).toFixed(2),
  rubCurrency: new Decimal(0.0).toFixed(2),
  hrvCurrency: new Decimal(0.0).toFixed(2),
  budgets: []
});

export default {
  state,
  actions,
  getters,
  mutations
};
