<template>
    <view class="order-merchant"> 
        <view class="name">
            <view>发货人员：<text>{{ data.name }}</text></view>
            <view>联系方式：<text>{{ data.phone }}</text></view>
        </view>
        <view>发货时间：<text>{{ data.startTime }}</text></view>
        <view>完成时间：<text>{{ data.endTime }}</text></view>
    </view>
</template>

<script>

export default {
    data() {
        return {
            data: {
                id: 1,
                name: "",
                phone: "",
                startTime: '',
                endTime: ''
            },
        };
    },
    props: ["orderMerchantContent"],
    mounted: function () {
        // console.log(this.orderMerchantContent, "ss"); 
        if (this.orderMerchantContent && this.orderMerchantContent.id) {
            this.data = this.orderMerchantContent;
        }
    },
};
</script>

<style lang="scss" scoped>
.order-merchant {
    width: 100%;
    padding: 10rpx 20rpx;

    > view {
        width: fit-content;
        margin-top: 10rpx;
        padding: 10rpx;
        border: 1px solid #000;
        border-radius: 10rpx;
    }

    .name {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 0;
        padding: 0;
        border: none;

        view {
            padding: 10rpx;
            border: 1px solid #000;
            border-radius: 10rpx;
        }
    }
}
</style>
