<template lang="pug">
.default
  nuxt
</template>

<script>
export default {
  created() {
    this.$router.replace({ path: '/budgets' });
  }
};
</script>

<style lang="scss" scoped>
.default {
  width: 100%;
}
</style>
