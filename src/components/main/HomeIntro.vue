<template>
  <div class="wrap homeBox">
    <p class="homeSubTitle">커피와 위스키가 함께하는 특별한 공간 그롤라</p>
    <div class="homeSubBox">
      <ul class="inlineBox">
        <li><img class="logoImg" src="@/assets/image/circleLogo.jpg" alt=""></li>
        <li class="text-left">로스팅의 신선함이 담긴 커피와 오랜 숙성의 깊이가 느껴지는 몰트 위스키가 만나는 곳. 각자의 향과 맛을 음미하며, 여운이 남는 특별한 시간을 그롤라가 선사합니다. 커피와 위스키의 매력을 동시에 경험할 수 있는 여유로운 공간에서 하루의 쉼을 느껴보세요.</li>
      </ul>
      <button class="homeBtn" @click="goLink('intro')">▶ 그롤라에 대해 더 자세히 알려드릴게요🐻</button>
    </div>
    <div class="homeSubBox">
      <div class="beans">
        <img src="@/assets/image/coffeebeans.jpg" alt="">
        <span>매일 직접 로스팅하는 뉴크롭 원두 <br> 
          스마트 로스터기를 이용한 편차없이 일관적인 원두</span>
      </div>
      <button class="homeBtn white" @click="goLink('beans')">▶ 다양한 원두를 소개할게요.☕</button>
    </div>
    <p class="homeSubTitle">매 초 변화되는 상황을 모니터링 하며 항상 최상의 품질의 원두를 로스팅합니다.</p>
    <div class="homeSubBox">
      <ul class="inlineBox">
        <li class="text-left">
          <b>스마트 로스터</b>
          <p>일 100kg 이상의 생산시설<br/>
            스트롱홀드 S9X, 스트롱홀드 S7X</p>
          <br/>
          <b>퀄리티 컨트롤 ( Q.C )</b>
          <p>수확한지 1년 내의 뉴크롭 사용<br/>
            15년 경력의 커피 로스팅 전문가의 로스팅</p>
        </li>
        <li><img class="margin-left" src="@/assets/image/s7x.jpg" alt=""></li>
      </ul>
    </div>
    <p class="homeSubTitle">원두 납품부터 커피 컨설팅까지, 커피 비즈니스의 모든 솔루션을 제공합니다.</p>
    <div class="homeSubBox">
      <p>원두 납품만 약속해 주세요<br>
        여러분의 카페도 몰트바로 새롭게 바뀝니다.
        <br><br>
        2024 골든커피어워드 빌크베이스 파이널리스트, 라떼가 맛있는 그롤라 원두 납품 계약을 맺어주시면, 무료 창업 컨설팅은 물론 기존 운영 매장엔 각종 메뉴 레시피 교육과 컨설팅, 그리고 위스키를 판매하여 저녁시간 매출을 증대 실킬 수 있는 컨설팅, 흔히 볼 수 없는 독립병입, 실글캐스크 및 각종 위스키 주류 유통까지 해결해 드립니다. <br><br>
        뿐만아니라 각종 위스키, 럼 등 증류주를 인퓨징하여 로스팅한 특별한 블렌딩의 원두와, 그 특별한 원두로 추출한 콜드브루, 드립백, 캡슐커피까지 판매상품의 다양성을 늘려드립니다.</p>
        <br>
      <img class="gcaImg" src="@/assets/image/gca.jpg" alt="">
      <button class="homeBtn" @click="goLink('contact')">▶ 문의하러 가기📞</button>
    </div>
  </div>
</template>

<script>

export default {
  components: {
  },
  data() {
    return {
      
    }
  },
  methods: {
    goLink(name) {
      if (name === 'intro') {
        this.$router.push('/about')
      } else if (name === 'beans') {
        this.$router.push('/product')
      } else if (name === 'contact') {
        this.$router.push('/qmenu')
      }
    }
  }
}
</script>

<style lang="scss">
.homeBox {
  .homeSubBox {
    position: relative;
    width: 100%;
    margin-bottom: 36px;
    padding-bottom: 26px;
    color: #000;
    font-size: 1rem;
    .inlineBox {
      margin: 0;
      padding: 0;
      li {
        display: inline-block;
        vertical-align: middle;
        width: 50%;
        img {
          width: 100%;
          &.logoImg {
            width: inherit;
          }
          &.margin-left {
            margin-left: 6px;
          }
        }
      }
    }
    .beans {
      position: relative;
      width: 100%;
      height: 260px;
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        filter: brightness(0.7);
        border-radius: 4px;
      }
      span {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 80%;
        transform: translate(-50%, -50%);
        z-index: 1111;
        color: #fff;
        font-size: 1.1rem;
        font-weight: bold;
        text-shadow: 1px 2px 7px #0f0f0f;
      }
    }
    .gcaImg {
      width: 60%;
    }
    .text-left {
      text-align: left;
    }
    .homeBtn {
      position: absolute;
      right: 0;
      bottom: 0;
      color: #000;
      background: none;
      cursor: pointer;
      border-bottom: 1px solid;
      border-radius: 0;
      padding-bottom: 2px;
      font-size: 10px;
      // &.white {
      //   color: #fff;
      //   right: 5px;
      //   bottom: 5px;
      // }
    }
  }
  .homeSubTitle {
    font-size: 1.2rem;
    font-weight: bold;
    margin: 2.8rem 0;
    padding-top: 10px;
    border-top: 5px solid;
  }
}

@media screen and (max-width: 418px) {
  .homeBox {
    .homeSubBox {
      font-size: .8rem;
      .inlineBox {
        li {
          img {
            &.logoImg {
              width: 80%;
            }
          }
        }
      }
      .gcaImg {
        width: 60%;
      }
    }
  }

}
</style>
