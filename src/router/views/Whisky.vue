<template>
    <Layout class="menu">
      <step v-if="!resultFlag" @goResult="goResult"></step>
      <result v-if="resultFlag" :resultType="resultType" @replay="replay"></result>
    </Layout>
  </template>
  
  <script>
  import Layout from '@/router/layouts/index.vue'
  import { mapGetters, mapActions } from 'vuex';
  import Step from '@/components/test/Step.vue';
import Result from '@/components/test/Result.vue';

  export default {
    components: { Layout, Step, Result},
    data() {
      return {
        resultFlag: false,
        resultType: 0
      }
    },
    computed: {
    },
    created() {
    },
    beforeRouteLeave (to, from, next) {
    },
    methods: {
      goResult (num) {
        if (num) {
          this.resultFlag = true
          this.resultType = num
        }
      },
      replay (flag) {
        if (flag) {
          this.resultFlag = false
          this.resultType = 0
        }
      }
    }
  };
  </script>
  