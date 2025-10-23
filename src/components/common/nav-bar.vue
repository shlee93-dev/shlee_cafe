<template>
  <div class="menubar">
    <div class="main-area">
      <router-link :class="{'active': location === 1}" :to="`/`"></router-link>
    </div>
    <div class="else-area">
      <router-link :class="{'active': location === 2}" :to="`/about`">소개</router-link>
      <router-link :class="{'active': location === 3}" :to="`/product`">원두</router-link>
      <a :class="{'active': location === 4}" href="https://smartstore.naver.com/grolar" target="_blank">구매</a>
      <router-link :class="{'active': location === 5}" :to="`/quest`">문의</router-link>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    location: Number
  }
}
</script>


