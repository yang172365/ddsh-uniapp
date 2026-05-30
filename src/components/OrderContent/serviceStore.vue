<template>
    <view class="order-srevice-store"> 
        <view class="name">
            <view>分拣人员：<text>{{ data.name }}</text></view>
            <view>联系方式：<text>{{ data.phone }}</text></view>
        </view>
        <view>分拣时间：<text>{{ data.time }}</text></view>
        <view class="name">
            <view>核销人员：<text>{{ data.nameSecond }}</text></view>
            <view>联系方式：<text>{{ data.phoneSecond }}</text></view>
        </view>
        <view>自提 / 到家：<text>{{ data.startTime }}</text></view>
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
                time: '',
                nameSecond: "",
                phoneSecond: "",
                startTime: '',
                endTime: ''
            },
        };
    },
    props: ["orderServiceStoreContent"],
    mounted: function () {
        // console.log(this.orderServiceStoreContent, "ss");
        if (this.orderServiceStoreContent && this.orderServiceStoreContent.id) {
            this.data = this.orderServiceStoreContent;
        }
    },
};
</script>

<style lang="scss" scoped>
.order-srevice-store {
    width: 100%;
    padding: 10rpx 20rpx;

    > view {
        width: fit-content;
        margin-top: 10rpx;
        padding: 10rpx;
        border: 1px solid #000;
        border-radius: 10rpx;
    }

    > view:first-child {
        margin-top: 0;
    }

    .name {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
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
