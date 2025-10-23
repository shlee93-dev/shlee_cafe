<template>
    <div class="modal-area">
        <div class="modalDiv">
            <h3 v-if="title">{{ title }}</h3>
            <p v-html="content"></p>
            <button class="closeModal" :class="{'only': type === 1}" @click="closeBtn">{{ type === 1 ? '확인': '취소' }}</button>
            <button v-if="type === 2" class="funcModal" @click="backBtn">{{ funcBtnName }}</button>
        </div>
        <div class="backDark"></div>
    </div>
</template>

<script>
    export default {
        props : {
            content: String,
            type: Number,
            funcBtnName: String,
            title: String
        },
        methods : {
            closeBtn () {
                this.$emit('closeBtn')
            },
            backBtn () {
                if (this.$route.name === 'read') {
                    this.$emit('deleteBtn')
                } else {
                    this.$router.go(-1)
                    this.$emit('backFn')
                }
                this.closeBtn()
            }
        }
    }
</script>

<style lang="scss">
.modal-area {
    position: fixed;
    left: 0;
    top: 0%;
    width: 100%;
    height: 100%;
    z-index: 100;
    .modalDiv {
        width: 250px;
        background: #fff;
        position: relative;
        top: 35%;
        left: 50%;
        transform: translate(-35%, -50%);
        border-radius: 8px 8px 0 0;
        z-index: 999;
        h3 {
            padding: 5px;
        }
        p {
            padding: 20px 20px;
            font-size: 14px;
        }
        button {
            position: relative;
            bottom: 0;
            display: inline-block;
            vertical-align: middle;
            height: 40px;
            width: 50%;
            margin: 0;
            border-radius:0;
            &.closeModal {
                &.only {
                    width: 100%;
                }
            }
        }
    }
    .backDark {
        position: absolute;
        display: block;
        left: 0;
        top: 0;
        background: #000;
        opacity: 0.2;
        width: 100%;
        height: 100%;
        z-index: 100;
    }
}
</style>