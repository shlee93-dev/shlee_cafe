<template>
    <Layout class="menu">
      <Tabs :tabCount="3" :tabArr="['블렌딩 원두', '디카페인 원두', '인퓨징 원두']" @clickBtn="clickBtn"/>
      <ProductList :activeBtn="activeBtn"></ProductList>
    </Layout>
  </template>
  
  <script>
  import Layout from '@/router/layouts/index.vue'
  import Tabs from '@/components/common/Tabs.vue';
  import ProductList from '@/components/board/ProductList.vue';

  export default {
    components: { Layout, Tabs, ProductList },
    data() {
      return {
        activeBtn: 0,
        
      }
    },
    mounted() {
      window.scrollTo(0,0)
    },
    methods: {
      clickBtn(num) {
        this.activeBtn = num
      }
    }
  };
  </script>
  
  