<template>
    <div class="map_wrap">
        <div class="map_txt">
            <p class="copyAddress">· 경기 수원시 팔달구 인계로124번길 27-10 엘리시아IT타워 108호
                <button @click="copyText('address')">📋</button>
            </p>
            <p class="copyJibun">· 인계동 1040
                <button @click="copyText('jibun')">📋</button>
            </p>
            <p class="toggleBox" v-if="copiedMessage">{{ copiedMessage }}</p>
        </div>
        <div id="map" class="map-area" style="width:calc(100% - 40px);height:400px;"></div>
    </div>
</template>

<script>
    export default {
        data () {
            return {
                map: '',
                copiedMessage: ''
            }
        },
        mounted () {
            this.getMap()
        },
        methods : {
            getMap () {
                var container = document.getElementById('map');
                var position = new kakao.maps.LatLng(37.2659548, 127.0307806)
                var options = {
                    center: position,
                    level: 3
                };

                var map = new kakao.maps.Map(container, options);
                var marker = new kakao.maps.Marker({
                    position: position
                });
                marker.setMap(map);
            },
            async copyText(copyTarget) {
                var textToCopy = ''
                if (copyTarget === 'jibun') {
                    textToCopy = '인계동 1040'
                } else {
                    textToCopy = '경기 수원시 팔달구 인계로124번길 27-10 엘리시아IT타워 108호'
                }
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
.map_wrap {
    position: relative;
    display: block;
    .map-area {
        margin: 0 auto;
    }
    .map_txt {
        position: relative;
        text-align: left;
        margin-bottom: 30px;
        p {
            padding: 0;
            margin: 0;
            margin-bottom: 8px;
            font-size: 12px;
        }
        .toggleBox {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            color: #fff;
            padding: 4px;
            border-radius: 8px;
            background-color: rgba(0,0,0,0.6);
        }
    }
}
</style>