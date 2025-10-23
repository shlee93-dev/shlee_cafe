<template>
    <div class="qmenu_wrap">
        <div class="q_title">
            <span class="left"></span>
            <p>CONTACT US</p>
            <span class="right"></span>
        </div>
        <ul>
            <!-- <li><b>T.</b>010-4604-5292</li> -->
            <li><b>E.</b>hjs860107@naver.com <button @click="copyMail">📋</button></li>
            <li><b>I.</b><a href="https://www.instagram.com/gro_lar" target="_blank">@gro_lar</a></li>
        </ul>
    </div>
</template>

<script>
    export default {
        data () {
            return {
            }
        },
        mounted () {
        },
        methods : {
            async copyMail() {
                var textToCopy = 'hjs860107@naver.com'
                try {
                    await navigator.clipboard.writeText(textToCopy);
                    this.copiedMessage = "복사되었습니다!";
                } catch (error) {
                    console.error("복사 실패:", error);
                    this.copiedMessage = "복사에 실패했습니다.";
                }
                
                // 복사 성공 메시지를 2초 후에 지우기
                setTimeout(() => {
                    this.copiedMessage = "";
                }, 500);
            }
        }
    }
</script>

<style lang="scss">
.qmenu_wrap {
    margin: 80px 0;
    .q_title {
        position: relative;
        font-weight: bold;
        span {
            position: absolute;
            top: 50%;
            width: calc(50% - 70px);
            height: 1px;
            background: #5a385a;
            &.left {
                left: 0;
            }
            &.right {
                right: 0;
            }
        }
    }
    ul {
        margin: 64px auto;
        text-align: left;
        width: 250px;
        li {
            margin-bottom: 0.8em;
        }
    }
}
</style>