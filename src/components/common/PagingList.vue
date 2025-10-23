<template>
    <div class="paging-area">
        <button @click="previousPage(false)" :disabled="currentIndex === 1"> 맨앞 </button>
        <button @click="previousPage(true)" :disabled="currentIndex === 1"> 뒤로 </button>
        <ul class=pageList>
            <li :class="{'active': item === currentIndex}" v-for="item in totalPages" :key="item.id" @click="indexFn(item)">{{ item }}</li>
        </ul>
        <button @click="nextPage(true)" :disabled="currentIndex === totalPages"> 다음 </button>
        <button @click="nextPage(false)" :disabled="currentIndex === totalPages"> 맨끝 </button>
    </div>
</template>
<script>
export default {
    name: 'PagingView',
    props: {
        itemsPerPage: Number,
        itemsLength: Number
    },
    data() {
        return {
            currentIndex: 1
        }
    },
    computed: {
        totalPages() {
            return Math.ceil(this.itemsLength / this.itemsPerPage )
        },
        perPageList () {
            const startIndex = (this.currentIndex - 1) * this.itemsPerPage + 1
            const endIndex = startIndex + this.itemsPerPage - 1
            const list = Array.from({length: endIndex - startIndex + 1}, (_, index) => index + startIndex)
            return list
        }
    },
    methods: {
        nextPage(type) {
            if (type) {
                if (this.currentIndex < this.totalPages) {
                    this.currentIndex++;
                }
            } else {
                this.currentIndex = 3
            }
            this.$emit('startIndex', this.currentIndex)
        },
        previousPage (type) {
            if (type) {
                if (this.currentIndex > 1) {
                    this.currentIndex--;
                }
            } else {
                this.currentIndex = 1
            }
            this.$emit('startIndex', this.currentIndex)
        },
        indexFn(item) {
            this.currentIndex = item
            this.$emit('startIndex', this.currentIndex)
        }
    }
}
</script>
<style lang="scss">
    .paging-area {
        display: inline-block;
        vertical-align: middle;

        ul.pageList {
            display: inline-block;
            vertical-align: middle;
            li {
                display: inline-block;
                vertical-align: middle;
                padding:  0 10px;

                &.active {
                    font-weight: bold;
                    border-bottom: 1px solid #111;
                }
            }
        }

        button {
            border: 0;
            &:disabled {
                background-color: #b3b3b3;
            }
        }
    }
</style>
