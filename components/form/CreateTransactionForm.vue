<template lang="pug">
.form-transaction
    form.form-transaction__adding(@submit.prevent="saveTransaction")
      .form-transaction__adding_name
        .bname Transaction Description:
        .form-transaction__adding_input
          input.name(type="text" v-model="name" name="name" autofocus placeholder="Set transactions's name")
      .form-transaction__adding_currency
        .name Transaction Currency:
        .dropdown
          input.dropdown__input(placeholder="Choose your currency" v-model="selectedCurrency" name="currency")
          .dropdown__chevron(@click="changePseudooptions")
        .pseudooptions(v-if="openPseudooptions")
          .pseudooptions__all(v-for="(currency, i) in currencyArray" :key="i")
            .pseudooptions__all_row(@click="addNewTransactions(i)") {{ currency }}
      .form-transaction__adding_summ
        .summ__name Transactions Summ:
        .summ__input
          input.summ(type="text" v-model="summ" placeholder="Enter summ" name="summ")
        .form-transaction__adding_buttons
          input.ok(type="submit" value="Ok")
          .cancel(@click="cancelTransactionForm") Cancel
</template>

<script>
import { mapActions, mapGetters } from 'vuex';
import currencies from '../../helpers/currencies.js';

export default {
  data: () => ({
    closeTransactionForm: false,
    currencyArray: currencies,
    summ: '',
    name: '',
    openPseudooptions: false,
    selectedCurrency: ''
  }),
  computed: {
    ...mapGetters(['getCurrentBudgetId'])
  },
  methods: {
    ...mapActions(['setTransaction']),
    addNewTransactions(ind) {
      this.currencyArray.forEach((item, i) => {
        if (i === ind) {
          this.selectedCurrency = item;
        }
      });
      this.openPseudooptions = !this.openPseudooptions;
    },
    changePseudooptions() {
      this.openPseudooptions = !this.openPseudooptions;
    },
    cancelTransactionForm() {
      this.showAdding = !this.showAdding;
      this.$emit('cancelTransactionForm', this.closeTransactionForm);
    },
    saveTransaction(e) {
      let withoutComma;
      // eslint-disable-next-line
      console.log('e.target.summ.value = ', e.target.summ.value);
      if (e.target.summ.value.search(',') !== -1) {
        withoutComma = e.target.summ.value.replace(/,/g, '.');
      } else {
        withoutComma = e.target.summ.value;
      }

      const newTransactions = {
        name: e.target.name.value,
        currency: e.target.currency.value,
        summ: Number(withoutComma)
      };

      this.showAdding = !this.showAdding;

      this.$emit('saveTransaction', this.closeTransactionForm);

      this.setTransaction(newTransactions);
    }
  }
};
</script>

<style lang="scss" scoped>
@import '../../assets/css/create-transaction-form.scss';
</style>
