<template>
  <div class="image-slide">
    <carousel :items-to-show="1" :wrapAround="true" :slideWidth="800">
      <slide v-for="slide in items" :key="slide.id">
          <img class="slideImg" :src="slide.url" alt="">
      </slide>
      <template #addons>
        <navigation />
        <pagination />
      </template>
    </carousel>
  </div>
</template>

<script>
import 'vue3-carousel/dist/carousel.css'
import { Carousel, Slide, Pagination, Navigation } from 'vue3-carousel'

export default {
  components: {
    Carousel,
    Slide,
    Pagination,
    Navigation,
  },
  data() {
    return {
      items: [
          {id: 1, url: require('@/assets/image/banner1.jpg')},
          {id: 2, url: require('@/assets/image/banner2.jpg')},
          {id: 3, url: require('@/assets/image/banner3.jpg')},
          {id: 4, url: require('@/assets/image/banner4.jpg')},
          {id: 5, url: require('@/assets/image/banner5.jpg')}
        ]
    }
  }
}
</script>

<style lang="scss">
.image-slide {
  position: relative;
  display: block;
  height: 400px;
  width: 800px;
  margin: 0 auto;
  text-align: center;
  section {
    padding: 0 !important;
  }
  img {
    position: relative;
    display: block;
    max-height: 400px;
    height: 100%;
    width: 800px;
    border-radius: 6px;
  }
}
.carousel__item {
  width: 800px;
  border-radius: 8px;
}
</style>
