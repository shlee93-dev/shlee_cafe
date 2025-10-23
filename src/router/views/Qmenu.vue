<template>
    <Layout class="menu">
      <Contact />
    </Layout>
  </template>
  
  <script>
  import Layout from '@/router/layouts/index.vue'
  import Contact from '@/components/common/Contact.vue'
  export default {
    components: { Layout, Contact },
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
  