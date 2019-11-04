<template lang="pug">
    .table
        table.table__form(v-if="checkBudgets")
            thead.table__thead
                tr.table__thead_row
                    th(v-for="(item, i) in headArray" :key="i" :class='"row" + (i+1)')
                        div(:class='"data" + (i+1)') {{ item }}
            tbody.table__tbody
                tr.table__tbody_row(v-for="(item, i) in getBudgets" :key="i")
                  td.name(@click="routeToBudget(i)") {{ item.name }}
                  td.currency {{ item.currency }}
                  td.limit {{ item.limit }}
                  td.remain {{ item.remBudget }}
                  td.avg {{ item.avgSumm }}
                  td.min {{ item.minSumm }}
                  td.max {{ item.maxSumm }}
                  td.budget-delete
                    button.erase(@click="erase(i)") X
        .budget__preview(v-if="!checkBudgets")
          span.budget__preview_no-active There are no active budgets yet...
          span.budget__preview_new-one Please, create new one
</template>

<script>
import { mapActions, mapGetters } from 'vuex';
export default {
  data: () => ({
    headArray: [
      'Budget name',
      'Currency',
      'Limit',
      'Remaining budget',
      'Average transaction summ',
      'Min Transactions Summ',
      'Max Transactions Summ',
      'Delete'
    ]
  }),
  computed: {
    ...mapGetters(['getBudgets']),
    checkBudgets() {
      return this.getBudgets.length > 0;
    }
  },
  created() {
    this.receiveBudgets();
  },
  methods: {
    ...mapActions(['deleteSelectedBudget', 'receiveBudgets']),
    erase(ind) {
      this.deleteSelectedBudget(ind);
    },
    routeToBudget(ind) {
      this.$router.push(`budgets/${ind}`);
    }
  }
};
</script>

<style lang="scss" scoped>
@import '../../assets/css/budgets-table.scss';
</style>
