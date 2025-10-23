<template>
  <router-view :key="$route.fullPath" />
</template>

<script>
import TheNavBar from '@/components/common/nav-bar.vue';
export default {
  name: 'App',
  components: {
    TheNavBar
  }
}
</script>

<style>
#app {
  font-family: "Hahmlet", serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #5A382C;
  margin: 0 40px 40px;
}
@media screen and (max-width: 640px) {
  #app {
    margin: 0 20px 40px;
  }
}
</style>
