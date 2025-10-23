<template>
  <Layout class="Home">
    <HomeIntro></HomeIntro>
  </Layout>
</template>

<script>
import Layout from '@/router/layouts/index.vue'
import HomeIntro from '@/components/main/HomeIntro.vue';

export default {
  components: { Layout, HomeIntro },
  mounted() {
    window.scrollTo(0,0)
  },
  methods: {
  },
  computed: {
  }
};
</script>

<style lang="scss">

</style>