<template lang="pug">
  .budget
    .budget__form-wrapper(v-if="showAdding")
      Form(@emitSaveData="listenForm" @cancel="closeForm")
    .budget__table(v-if="showBudgets" :class="{'blur-filter': showAdding}")
      .budget__table_add-budget
        .add-new-budget Add new budget
        .button__plus(@click="showForm") +
      BudgetsTable
</template>

<script>
import { mapActions, mapGetters } from 'vuex';
import Form from './form/CreateBudgetForm';
import BudgetsTable from './budgetsTable/BudgetsTable';

export default {
  components: {
    Form,
    BudgetsTable
  },
  data: () => ({
    showAdding: false,
    showContent: true,
    showBudgets: true,
    createdBudget: {}
  }),
  computed: {
    ...mapGetters(['getBudgets'])
  },
  created() {
    this.setCurrencies();
  },
  methods: {
    ...mapActions(['setCurrencies']),
    closeForm(data) {
      this.showAdding = data;
      this.showBudgets = !data;
    },
    listenForm(data) {
      this.showAdding = data;
      this.showBudgets = !data;
    },
    showForm() {
      this.showContent = false;
      this.showAdding = !this.showAdding;
    }
  }
};
</script>

<style lang="scss" scoped>
@import '../assets/css/budget.scss';
</style>
