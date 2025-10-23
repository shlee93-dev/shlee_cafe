<template>
    <div>
      <div class="tabContents">
        <div id="tab1" class="subtitle">1. 블렌딩 원두 소개</div>
        <div class="contentItem" v-for="(item, idx) in blendingA" :key="item.id">
          <div class="itemImg" v-if="idx % 2 === 0">
            <img :src="require(`@/assets/image/${item.img}.jpg`)" alt="" />
          </div>
          <div class="itemTxt" :class="idx % 2 === 0 ? 'text-right' : 'text-left'">
            <div v-html="item.content"></div>
          </div>
          <div class="itemImg" v-if="idx % 2 !== 0">
            <img :src="require(`@/assets/image/${item.img}.jpg`)" alt="" />
          </div>
        </div>
      </div>
  
      <div class="tabContents">
        <div id="tab2" class="subtitle">2. 디카페인 원두 소개</div>
        <div class="contentItem" v-for="(item, idx) in blendingB" :key="item.id">
          <div class="itemImg" v-if="idx % 2 === 0">
            <img :src="require(`@/assets/image/${item.img}.jpg`)" alt="" />
          </div>
          <div class="itemTxt" :class="idx % 2 === 0 ? 'text-right' : 'text-left'">
            <div v-html="item.content"></div>
          </div>
          <div class="itemImg" v-if="idx % 2 !== 0">
            <img :src="require(`@/assets/image/${item.img}.jpg`)" alt="" />
          </div>
        </div>
      </div>
  
      <div class="tabContents">
        <div id="tab3" class="subtitle">3. 위스키 인퓨징 원두 소개</div>
        <div class="contentItem" v-for="(item, idx) in blendingC" :key="item.id">
          <div class="itemImg" v-if="idx % 2 === 0">
            <img :src="require(`@/assets/image/${item.img}.jpg`)" alt="" />
          </div>
          <div class="itemTxt" :class="idx % 2 === 0 ? 'text-right' : 'text-left'">
            <div v-html="item.content"></div>
          </div>
          <div class="itemImg" v-if="idx % 2 !== 0">
            <img :src="require(`@/assets/image/${item.img}.jpg`)" alt="" />
          </div>
        </div>
      </div>
    </div>
  </template>
  

<script>
export default {
    props: {
        activeBtn: Number
    },
    data() {
        return {
            blendingA:[
                { name: '그롤라 블렌딩', img: 'bean1', content: '<li class="item_title">그롤라 블렌딩</li> <li class="item_sub">브라질, 인도네시아, 에티오피아<br>PERFECT BALANCE<br>CHOCOLATE / DRIED FRUIT</li> <li class="item_txt">가장 완벽한 밸런스<br>어떤 메뉴던지 잘 어울리는 단맛, 산미, 바디감<br>커피가 낼 수 있는 모든 맛을<br>완벽한 밸런스로 표현한<br>특히나 라떼에 잘 어울리는 환상의 밸런스</li>'},
                { name: '판다 블렌딩', img: 'bean4', content: '<li class="item_title">판다 블렌딩</li> <li class="item_sub">브라질, 콜롬비아, 과테말라<br>ORDINARY BUT POPULAR<br>BLACK SUGAR / NUTTY</li> <li class="item_txt">가장 기본적인 맛 그래서 가장 맛있는 블렌딩<br>어디에나 어울리는 맛<br>커피 하면 떠오르는 가장 기본적인 맛을<br>가득 채웠습니다</li>'},
                { name: '폴라 블렌딩', img: 'bean5', content: '<li class="item_title">폴라 블렌딩</li> <li class="item_sub">브라질, 콜롬비아, 에티오피아<br>PEACEFUL RELAXTION<br>FLORAL / WINEY</li> <li class="item_txt">꽃처럼 화사하고 과일처럼 상큼한 블렌딩<br>에티오피아의 화사함이 어울어져<br>커피맛은 물론 향긋한 꽃차의 향까지 담았습니다<br>나른한 오후를 향긋하게 만들어드리는 블렌딩</li>'},
                { name: '그리즐리 블렌딩', img: 'bean2', content: '<li class="item_title">그리즐리 블렌딩</li> <li class="item_sub">브라질, 콜롬비아<br>MOST STRONG<br>DARK CHOCOLATE / SMOKE</li> <li class="item_txt">피곤한 하루의 정신을 번쩍 채워줄<br>그리즐리 베어 같은 스트롱 블렌딩<br>진한 단맛과 스모크한 커피의 맛이<br>피곤한 여러분에게 큰 힘을 드립니다</li>'},
                { name: '코디악 블렌딩', img: 'bean3', content: '<li class="item_title">코디악 블렌딩</li> <li class="item_sub">브라질, 베트남, 에티오피아<br>ALL OF COFFEE FLAVOR<br>NUTTY / CHOCOLATE / BARLEY</li> <li class="item_txt">모든 커피의 맛을 전부 담은 블렌딩<br>베트남의 구수한 맛과<br>브라질의 단맛, 에티오피아의 화사함<br>가장 무난하고 가장 질리지 않을<br>호불호 없는 맛에 경제적인 가격까지 담은 블렌딩</li>'}
                ],
                blendingB:[
                { name: '디카페인 블렌딩', img: 'bean9', content: '<li class="item_title">디카페인 블렌딩</li> <li class="item_sub">브라질, 콜롬비아<br>PERFECT DECAF<br>CHOCOLATE / NUTTY</li> <li class="item_txt">디카페인은 맛이 없다?<br>카페인에 약한분들<br>저녁에도 커피를 즐기고 싶으신 분들<br>더 이상 맛없는 디카페인 커피 드시지 마세요<br>디카페인도 맛있는 블렌딩</li>'}
                ],
                blendingC:[
                { name: '럼 인퓨징 블렌딩', img: 'bean6', content: '<li class="item_title">럼 인퓨징 블렌딩</li> <li class="item_sub">브라질, 인도네시아, 에티오피아, 과테말라<br>#DARK CHOCOLATE #SUGAR CANE<br>#CARAMEL #ROASTED NUTS</li> <li class="item_txt">사탕수수로 만든 스파이시하고 달콤한 럼에<br>밸런스 좋은 생두를 무산소 인퓨징 하여<br>럼 특유의 진한 단맛과<br>과일같은 풍미가 좋은 인퓨징 커피</li>'},
                { name: '버번 인퓨징 블렌딩', img: 'bean7', content: '<li class="item_title">버번 인퓨징 블렌딩</li> <li class="item_sub">브라질, 콜롬비아, 과테말라, 에티오피아<br>#SMOKE OAK #ROASTED NUTS<br>#DARK CHOCOLATE #VANILLA</li> <li class="item_txt">미국을 대표하는 옥수수로 만든 버번 위스키에<br>고소하고 향긋한 블렌딩의 생두를<br>무산소 인퓨징 하여<br>버번 특유의 그윽하며 달콤한 맛과<br>고소한 커피의 맛이 잘 어울어지는<br>인퓨징 커피</li>'},
                { name: '조니워커 인퓨징 블렌딩', img: 'bean8', content: '<li class="item_title">조니워커 인퓨징 블렌딩</li> <li class="item_sub">브라질, 에티오피아, 콜롬비아<br>#SMOKE #DARK CHOCOLATE<br>#CITRUS #ROASTED NUTS</li> <li class="item_txt">블렌디드 위스키인 조니워커 레드 위스키에<br>화사함이 특징인 블렌딩의 생두를<br>무산소 인퓨징 하여, 조니워커 특유의<br>시트러스 하고 청량함과, 화사한 커피의 맛이<br>잘 어우러지는 인퓨징 커피</li>'}
            ]
        }
    }
}
</script>
