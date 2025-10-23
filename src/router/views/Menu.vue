<template>
    <Layout class="menu">
      <p>그롤라 메뉴</p>
    </Layout>
  </template>
  
  <script>
  import Layout from '@/router/layouts/index.vue'
  import { mapGetters, mapActions } from 'vuex';

  export default {
    components: { Layout},
    data() {
      return {
      }
    },
    computed: {
    },
    created() {
    },
    beforeRouteLeave (to, from, next) {
    },
    methods: {
    }
  };
  </script>
  