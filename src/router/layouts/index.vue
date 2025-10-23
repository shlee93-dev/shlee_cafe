<template>
  <div class="mainLayout">
    <div class="fixLine top"></div>
    <the-nav-bar :location="currentLocation" />
    <div class="main_contents">
      <slot />
    </div>
    <div class="fixLine bottom"></div>
    <!-- <progree-bar v-if="progressState"/> -->
  </div>
</template>

<script>
import TheNavBar from "@/components/common/nav-bar.vue";
import ProgreeBar from '@/components/common/ProgreeBar.vue';
import { mapGetters } from "vuex";

export default {
  components: {
    TheNavBar,
    ProgreeBar,
  },
  computed: {
    currentLocation () {
      if (this.$route.name === 'home') {
        return 1
      } else if (this.$route.name === 'About') {
        return 2
      } else if (this.$route.name === 'Product') {
        return 3
      } else if (this.$route.name === 'Shop') {
        return 4
      } else if (this.$route.name === 'Qmenu') {
        return 5
      }
    },
    ...mapGetters(['progressState'])
  }
};
</script>