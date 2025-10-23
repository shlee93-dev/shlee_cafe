<template>
    <div class="test_wrap">
        <div class="testBg">
            <img class="testBgImg" :src="require(`@/assets/image/result_${resultType}.png`)" alt="">
        </div>
        <button class="startBtn" @click="replyBtn">테스트 다시하기</button>
    </div>
</template>

<script>
    export default {
        props: ['resultType'],
        data () {
            return {
                
            }
        },
        mounted () {
        },
        methods : {
            replyBtn () {
                this.$emit('replay', true)
            }
            
        },
        computed: {
            
        }
    }
</script>

<style lang="scss">
.test_wrap {
}
</style>