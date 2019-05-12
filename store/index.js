import Vue from 'vue';
import Vuex from 'vuex';
import * as actions from './actions/index';
import * as getters from './getters/index';
import * as mutations from './mutations/index';

Vue.use(Vuex);

export const store = () => ({
  state: {},
  actions,
  getters,
  mutations
});
