<template lang="pug">
.form-budget
    form.form-budget__adding(@submit.prevent="saveData")
      .form-budget__adding_name
        .bname Budget name:
        .form-budget__adding_input
          input.name(type="text" v-model="name" name="name" autofocus placeholder="Set budget's name")
      .form-budget__adding_currency
        .name Budget currency:
        .dropdown
          input.dropdown__input(placeholder="Choose your currency" v-model="selectedCurrency" name="currency")
          .dropdown__chevron(@click="changePseudooptions" :class="{transformed: openPseudooptions}")
        .pseudooptions
          .pseudooptions__all(v-for="(currency, i) in currencyArray" :key="i")
            .pseudooptions__all_row(@click="addNewBudget(i)" :class="{'row-trans': openPseudooptions}") {{ currency }}
      .form-budget__adding_limit
        .limit__name Budget limit:
        .limit__input
          input.limit(type="text" v-model="limit" placeholder="Enter limit" name="limit")
        .form-budget__adding_buttons
          input.ok(type="submit" value="Ok")
          .cancel(@click="cancel") Cancel
</template>

<script>
import { mapActions } from 'vuex';
import currencies from '../../helpers/currencies.js';

export default {
  data: () => ({
    closeForm: false,
    currencyArray: currencies,
    limit: '',
    name: '',
    openPseudooptions: false,
    selectedCurrency: ''
  }),
  methods: {
    ...mapActions(['setBudget', 'setCurrencies']),
    addNewBudget(ind) {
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
    cancel() {
      this.showAdding = !this.showAdding;
      this.$emit('cancel', this.closeForm);
    },
    saveData(e) {
      // eslint-disable-next-line
      let withoutComma;
      if (e.target.limit.value.search(',') !== -1) {
        withoutComma = e.target.limit.value.replace(/,/g, '.');
      } else {
        withoutComma = e.target.limit.value;
      }
      const newBudget = {
        name: e.target.name.value,
        currency: e.target.currency.value,
        limit: Number(withoutComma)
      };
      this.showAdding = !this.showAdding;
      this.$emit('saveData', this.closeForm);
      this.setBudget(newBudget);
      this.setCurrencies();
    }
  }
};
</script>

<style lang="scss" scoped>
@import '../../assets/css/create-budget-form.scss';
</style>
