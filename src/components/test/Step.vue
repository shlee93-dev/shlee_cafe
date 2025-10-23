<template>
    <div class="test_wrap">
        <div class="testBg">
            <img class="testBgImg" :src="require(`@/assets/image/${stepClass}.png`)" alt="">
            <ul class="testQuestion" v-if="question.length">
                <li v-for="(item, idx) in question" :key="idx" @click="clickQ(idx)">{{ item }}</li>
            </ul>
        </div>
        <button v-if="currentStep === 1" class="startBtn" @click="nextBtn">테스트 시작하기</button>
    </div>
</template>

<script>
    export default {
        data () {
            return {
                currentStep: 0,
                answerA: 0,
                answerB: 0,
                answerC: 0,
                answerD: 0,
                answerE: 0
            }
        },
        mounted () {
            this.currentStep = this.currentStep + 1
        },
        methods : {
            nextBtn() {
                this.currentStep = this.currentStep + 1
            },
            clickQ (idx) {
                if (idx === 0) {
                    this.answerA = this.answerA + 1
                } else if (idx === 1) {
                    this.answerB = this.answerB + 1
                } else if (idx === 2) {
                    this.answerC = this.answerC + 1
                } else if (idx === 3) {
                    this.answerD = this.answerD + 1
                } else if (idx === 4) {
                    this.answerE = this.answerE + 1
                }
                if (this.currentStep === 11) {
                    const resultType = { a: this.answerA, b: this.answerB, c: this.answerC, d: this.answerD, e: this.answerE };
                    const maxValue = Math.max(...Object.values(resultType));
                    const keysWithMaxValue = Object.keys(resultType).filter(key => resultType[key] === maxValue);
                    let maxKey;
                    if (keysWithMaxValue.length > 1) {
                        maxKey = keysWithMaxValue.sort()[0];
                        this.$emit('goResult', 'f')
                    } else {
                        maxKey = keysWithMaxValue[0];
                        this.$emit('goResult', maxKey)
                    }
                } else {
                    this.nextBtn()
                }
            }
        },
        computed: {
            stepClass () {
                if (this.currentStep > 1) {
                    return `step${this.currentStep}`
                } 
                return 'step1'
            },
            question () {
                if (this.currentStep === 2) {
                    return [
                        'a. 따뜻한 담요와 영화 한 편',
                        'b. 친구들과 신나는 파티',
                        'c. 밤하늘을 보며 산책',
                        'd. 새로운 맛집 탐방',
                        'e. 그냥 즉흥적으로 흘러가는 대로'
                    ]
                } else if (this.currentStep === 3) {
                    return [
                    'a. 달콤한 바닐라와 카라멜',
                    'b. 타오르는 나무의 스모키한 향',
                    'c. 싱그러운 사과와 배 향기',
                    'd. 고급스러운 초콜릿과 오크향',
                    'e. 독특하고 알 수 없는 향'
                    ]
                } else if (this.currentStep === 4) {
                    return [
                    'a. 집에서 느긋하게 힐링',
                    'b. 도심 속 화려한 호텔',
                    'c. 캠핑과 자연 탐험',
                    'd. 해외로 떠나는 럭셔리 여행',
                    'e. 예상치 못한 즉흥 여행'
                    ]
                } else if (this.currentStep === 5) {
                    return [
                    'a. 편안하고 다정한 사람',
                    'b. 에너지 넘치고 대담한 사람',
                    'c. 조용하고 사색적인 사람',
                    'd. 세련되고 우아한 사람',
                    'e. 호기심 많고 실험적인 사람'
                    ]
                } else if (this.currentStep === 6) {
                    return [
                    'a. 부드러운 치즈케이크',
                    'b. 스파이시한 진저 쿠키',
                    'c. 상큼한 레몬 타르트',
                    'd. 풍부한 초콜릿 무스',
                    'e. 실험적인 퓨전 디저트',
                    ]
                } else if (this.currentStep === 7) {
                    return [
                    'a. 누구나 좋아할 만한 무난한 선택',
                    'b. 나만의 독특한 개성이 드러나는 음료',
                    'c. 자연에서 얻은 신선한 느낌의 음료',
                    'd. 품격 있는 고급 음료',
                    'e. 색다르고 창의적인 음료'
                    ]
                } else if (this.currentStep === 8) {
                    return [
                    'a. 따뜻하고 생기 있는 봄',
                    'b. 활기차고 강렬한 여름',
                    'c. 풍요롭고 차분한 가을',
                    'd. 고요하고 아늑한 겨울',
                    'e. 계절마다 다른 매력을 즐긴다'
                    ]
                } else if (this.currentStep === 9) {
                    return [
                    'a. 안정과 편안함',
                    'b. 열정과 에너지',
                    'c. 자연과 연결된 느낌',
                    'd. 품격과 우아함',
                    'e. 창의성과 새로움'
                    ]
                } else if (this.currentStep === 10) {
                    return [
                    'a. 따뜻한 황금빛',
                    'b. 강렬한 붉은빛',
                    'c. 잔잔한 녹색이나 갈색',
                    'd. 깊고 짙은 남색',
                    'e. 무지개처럼 다채로운 색상'
                    ]
                } else if (this.currentStep === 11) {
                    return [
                    'a. 편안한 일상 이야기',
                    'b. 화끈한 모험담',
                    'c. 철학적이고 깊은 주제',
                    'd. 우아한 취미와 경험',
                    'e. 엉뚱하고 창의적인 상상'
                    ]
                }
                return []
            }
        }
    }
</script>

<style lang="scss">
.test_wrap {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: #fff;
    z-index: 999;
    .testBg {
        .testBgImg {
            width: 100%;
            height: auto;
            max-width: 500px;
            max-height: 500px;
        }
        width: 100%;
        height: 100%;
        display: block;
        position: relative;
    }
    .startBtn {
        position: absolute;
        left: 0;
        bottom: 0;
        width: 100%;
        height: 60px;
        z-index: 9999;
        text-decoration: underline;
        color: red;
        font-style: italic;
        font-weight: bold;
        background: #fff;
    }
    .testQuestion {
        position: absolute;
        top: 25%;
        left: 50%;
        transform: translate(-50%, -25%);
        text-align: left;
        font-size: 14px;
        color: #000;
        min-width: 220px;
        max-width: 400px;
        li {
            cursor: pointer;
            padding: 2px 4px;
            text-decoration: underline;
            &:active {
                background: #e11445;
                border-radius: 4px;
                color: #fff;
                text-decoration: underline;
            }
        }
    }
}
</style>