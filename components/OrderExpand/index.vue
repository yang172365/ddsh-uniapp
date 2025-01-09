<template>
    <view class="order-expand">
        <!-- <view class="name">
            <text class="num" v-if="data.num">共{{ data.num }}单</text>
            <button v-if="data.flag" @click="handleExpand">
                {{ data.expand ? "收起" : "展开" }}
            </button>
        </view> -->
        <view class="content">
            <template v-if="data.type === 1">
                <OrderHeader
                    v-for="item in data.children"
                    :key="item.id"
                    :orderHeader="item"
                ></OrderHeader>
            </template>
            <template v-if="data.type === 2">
                <OrderStatus
                    v-for="item in data.children"
                    :key="item.id"
                    :orderStatus="item"
                ></OrderStatus>
            </template>
            <template v-if="data.type === 3">
                <view v-for="item in data.children" :key="item.id">
                    <OrderStatus :orderStatus="item"></OrderStatus>
                    <OrderButton :orderButton="item"></OrderButton>
                </view>
            </template>
        </view>
    </view>
</template>

<script>
import OrderHeader from "@/components/OrderHeader";
import OrderStatus from "@/components/OrderStatus";
import OrderButton from "@/components/OrderButton";

export default {
    data() {
        return {
            data: {
                id: 1,
                type: 1,
                num: 0,
                flag: false,
                expand: false,
                children: [],
            },
        };
    },
    props: ["orderExpand"],
    components: {
        OrderHeader,
        OrderStatus,
        OrderButton,
    },
    mounted: function () {
        // console.log(this.orderExpand, "ss");
        if (this.orderExpand && this.orderExpand.id) {
            this.data = this.orderExpand;
        }
    },
};
</script>

<style lang="scss" scoped>
.order-expand {
    width: 100%;
    margin: 0 20rpx;

    .content ::v-deep .content {
        background: transparent !important;
    }

    .content ::v-deep .order-header > view {
        // background: #FACD91;
    }
}
</style>
