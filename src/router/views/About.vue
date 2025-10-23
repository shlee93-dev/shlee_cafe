<template>
    <Layout class="menu">
        <div>
          <Intro />
        </div>
        <h2 class="title">오시는길</h2>
        <Map />
    </Layout>
  </template>
  
  <script>
  import Layout from '@/router/layouts/index.vue'
  import Map from '@/components/common/Map.vue'
  import Intro from '@/components/main/Intro.vue';
  export default {
    components: { Layout, Map, Intro },
    data() {
      return {
      }
    },
    mounted () {
      window.scrollTo(0,0)
    },
    computed : {
    },
    methods: {
    }
  };
  </script>

  <style lang="scss">
    .menu {
      .title, .intro-title {
        position: relative;
        text-align: left;
        margin: 34px 0 24px;
        // border-top: 1px solid;
        padding-top: 8px;
        position: relative;
        &::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 85px;
          height: .15rem;
          background: #5A382C;
        }
      }
    }
  </style>
  