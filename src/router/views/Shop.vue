<template>
    <Layout class="menu">
      <p>스토어 페이지로 이동합니다</p>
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
  