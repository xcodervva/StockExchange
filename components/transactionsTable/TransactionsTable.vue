<template lang="pug">
    .table
      table.table__form
        thead.table__thead
          tr.table__thead_row
            th(v-for="(item, i) in headArray" :key="i" :class='"row" + (i+1)')
              div(:class='"data" + (i+1)') {{ item }}
        tbody
          tr.table__tbody_row(v-for="(item, i) in getAllTransactions" :key="i")
            td.description {{ item.name }}
            td.summ {{ item.summ }}
            td.currency {{ item.currency }}
            td.transaction-delete
              button.erase(@click="eraseTransaction(i)") X
      .transactions__preview(v-if="!checkTransactions")
        span.transactions__preview_no-active There are no transactions yet...
        span.transactions__preview_new-one Please, create new one
</template>

<script>
import { mapActions, mapGetters } from 'vuex';
export default {
  data: () => ({
    headArray: [
      'Transaction description',
      'Transactions summ',
      'Transactions currency',
      'Delete'
    ]
  }),
  computed: {
    ...mapGetters({
      currentBudgetById: 'getCurrentBudgetId',
      getAllTransactions: 'getAllTransactions'
    }),
    checkTransactions() {
      return this.getAllTransactions.length > 0;
    }
  },
  created() {
    this.currentBudgetId(this.$route.params.id);
    this.loadSelectedTransactions(this.$route.params.id);
    this.setCurrenciesBeforeTrans();
  },
  methods: {
    ...mapActions([
      'currentBudgetId',
      'deleteSelectedTransaction',
      'loadSelectedTransactions',
      'receiveTransactions',
      'setCurrenciesBeforeTrans'
    ]),
    eraseTransaction(ind) {
      const currentIndex = this.currentBudgetById;
      this.deleteSelectedTransaction({ ind, currentIndex });
    }
  }
};
</script>

<style lang="scss" scoped>
@import '../../assets/css/transactions-table.scss';
</style>
