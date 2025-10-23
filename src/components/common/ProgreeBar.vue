<template>
    <div class="progress-area">
       <div class="progressBar" ></div>
    </div>
</template>

<script>
    export default {
        data() {
            return {
                process: 0
            }
        },
        methods : {
            updateBar(percent) {
                this.progress + percent
            }
        }
    }
</script>

<style lang="scss">
.progress-area {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 50%;
    height: 15px;
    background: #ccc;
    border-radius: 5px;
    overflow: hidden;
    box-sizing: border-box;
}

.progressBar {
    height: 100%;
    width: 50%;
    border: 0;
    background-color: #4caf50;
    animation: fill-progress .5s linear forwards;
}
@keyframes fill-progress {
  from {
    width: 0%; 
  }
  to {
    width: 100%; 
  }
}
</style>