<template>
  <div class="wrap">
    <div class="intro-area">
      <h2 class="intro-title">로스터리 에스프레소바와<br>몰트바가 하나로 어우러지는<br>특별한 공간</h2>
      <p>그롤라는 커피와 몰트의 깊은 맛을 동시에 즐길 수 있는 특별한 브랜드입니다. 저희는 로스터리 에스프레소바와 몰트바를 한 곳에 모아, 독창적인 음료 문화를 제안합니다. 신선한 원두로 직접 로스팅한 에스프레소의 깊고 풍부한 맛, 그리고 고급스러운 몰트가 선사하는 향과 여운이 완벽하게 어우러진 이곳에서, 고객들은 맛의 진수를 경험할 수 있습니다.</p>
      <p>그롤라는 단순한 음료 매장을 넘어, 커피와 몰트가 만들어내는 정교한 조화를 통해 고객들에게 특별한 순간을 선사하는 것을 목표로 합니다. 커피 애호가와 몰트 애호가 모두가 만족할 수 있도록, 최고 품질의 원두와 몰트를 엄선하여 제공하며, 각 음료가 가진 고유한 개성을 최대한 살려냅니다.</p>
      <div class="image-slide">
        <carousel :items-to-show="5" :wrapAround="false">
          <slide v-for="slide in items" :key="slide.id">
              <img class="slideImg" :src="slide.url" alt="">
          </slide>
        </carousel>
      </div>
      <h2 class="intro-title">그롤라 매장의 특징</h2>
      <p class="intro-list"><b>1. 프리미엄 원두 로스팅:</b> 매장에서 직접 로스팅하여 신선함과 풍미를 극대화한 커피를 제공합니다. 각 원두의 특징을 살린 다양한 블렌드와 싱글 오리진 커피를 경험할 수 있습니다.</p>
      <p class="intro-list"><b>2. 몰트바의 품격:</b> 전 세계 다양한 몰트를 모아 한 잔의 완벽함을 추구합니다. 몰트와 커피의 조합은 물론, 독창적인 칵테일도 함께 즐길 수 있습니다.</p>
      <p class="intro-list"><b>3. 감각적인 인테리어:</b> 모던하면서도 따뜻한 공간 디자인으로, 커피와 몰트를 동시에 즐기며 편안하게 시간을 보낼 수 있는 분위기를 연출합니다.</p>
      <p class="intro-list"><b>4. 문화의 교차점:</b> 커피와 몰트, 두 가지의 문화를 한 공간에서 경험하며 새로운 미각의 여정을 떠나세요. 그롤라는 새로운 취향과 경험을 찾는 이들을 위한 최고의 장소입니다.</p>
      <!-- <h2 class="intro-title">그롤라 매장</h2> -->
       <br/><br/><br/>
      <p>이제 그롤라가 새로운 공간에서 여러분을 만날 준비를 마쳤습니다.<br/>이곳에서 커피와 몰트의 특별한 만남을 경험하며, 그동안 느껴보지 못한 감각적인 즐거움을 발견해보세요.</p>
    </div>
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
          {id: 1, url: require('@/assets/image/main01.jpg')},
          {id: 2, url: require('@/assets/image/main02.jpg')},
          {id: 3, url: require('@/assets/image/main03.jpg')},
          {id: 4, url: require('@/assets/image/main04.jpg')},
          {id: 5, url: require('@/assets/image/main05.jpg')},
          {id: 6, url: require('@/assets/image/main06.jpg')},
          {id: 7, url: require('@/assets/image/menu01.jpg')},
          {id: 8, url: require('@/assets/image/menu02.jpg')},
          {id: 9, url: require('@/assets/image/menu03.jpg')},
          {id: 10, url: require('@/assets/image/menu04.jpg')},
          {id: 11, url: require('@/assets/image/menu05.jpg')},
          {id: 12, url: require('@/assets/image/menu06.jpg')},
          {id: 13, url: require('@/assets/image/menu07.jpg')},
          {id: 14, url: require('@/assets/image/menu08.jpg')},
          {id: 15, url: require('@/assets/image/menu09.jpg')},
          {id: 16, url: require('@/assets/image/menu10.jpg')},
          {id: 17, url: require('@/assets/image/menu11.jpg')},
          {id: 18, url: require('@/assets/image/menu12.jpg')},
          {id: 19, url: require('@/assets/image/menu13.jpg')},
          {id: 20, url: require('@/assets/image/menu14.jpg')},
          {id: 21, url: require('@/assets/image/menu15.jpg')},
          {id: 22, url: require('@/assets/image/menu16.jpg')},
          {id: 23, url: require('@/assets/image/menu17.jpg')},
          {id: 24, url: require('@/assets/image/menu18.jpg')},
          {id: 25, url: require('@/assets/image/menu19.jpg')},
          {id: 26, url: require('@/assets/image/menu20.jpg')},
          {id: 27, url: require('@/assets/image/menu21.jpg')},
          {id: 28, url: require('@/assets/image/menu22.jpg')},
          {id: 29, url: require('@/assets/image/menu23.jpg')},
          {id: 30, url: require('@/assets/image/menu24.jpg')},
          {id: 31, url: require('@/assets/image/menu25.jpg')},
          {id: 32, url: require('@/assets/image/menu26.jpg')},
          {id: 33, url: require('@/assets/image/menu27.jpg')}
        ]
    }
  }
}
</script>

<style lang="scss">
.image-slide {
  position: relative;
  display: block;
  margin: 42px 0;
  section {
    padding: 0 !important;
  }
  img {
    position: relative;
    display: block;
    max-height: 160px;
    height: 100%;
    width: calc(100% - 2px);
  }
}
.carousel__item {
  width: 800px;
  border-radius: 8px;
}
.intro-area {
  margin-top: 22px;
  img,p {
    display: inline-block;
    vertical-align: middle;
    color: #000;
  }
  .intro-list {
    background: #FFF5CC;
    border-radius: 8px;
    padding: 5px;
    text-align: left;
    width: 100%;
  }
}
</style>
