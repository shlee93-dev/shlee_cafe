<template>
  <div class="tabs">
    <ul class="tabitems">
      <li class="item" v-for="(name, idx) in tabArr" :key="idx">
        <button class="tabBtn" :class="{'active': activeBtn === idx}" @click="clickBtn(idx)">{{ name }}</button>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  props: {
    tabCount: Number,
    tabArr: Array
  },
  data() {
    return {
      activeBtn: 0,
      activeContent: 0
    }
  },
  methods: {
    clickBtn(n) {
      this.activeBtn = n
      this.$emit('clickBtn', n)
      var scrollH = 0
        if (n === 1) {
          scrollH = document.getElementById('tab2').offsetTop - 10
        } else if (n === 2) {
          scrollH = document.getElementById('tab3').offsetTop - 10
        } else {
          scrollH = document.getElementById('tab1').offsetTop - 10
        }
        window.scrollTo({
          top: scrollH, // 최상단 위치
          behavior: 'smooth' // 부드러운 스크롤
        });
    }
  }
}
</script>
<style lang="scss">

</style>


