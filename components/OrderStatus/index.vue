<template>
    <view class="order-status">
        <view>
            <text>订单编号：{{ data.name }}</text>
            <text
                >订单状态：{{
                    data.statusText ? data.statusText : data.status
                }}</text
            >
        </view>
        <view :class="data.nickFlag ? '' : 'margin-no'">
            <text v-if="data.nickFlag">商户名称：{{ data.nick }}</text>
            <text>口袋号：{{ data.num }}</text>
        </view>
        <view class="time">
            <text>{{ data.nickTime }}：{{ data.time }}</text>
        </view>
        <view v-if="data.additional" class="additional">
            <view>
                <text>{{data.additional.timeText ? data.additional.timeText : '取货时间'}} : {{ data.additional.time }}</text>
                <text>口袋号：{{ data.additional.code }}</text>
            </view>
            <view>
                <text>服务门店商户名称：{{ data.additional.name }}</text>
                <text @click="handleOperate">{{ data.additional.text }}</text>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            data: {
                id: 1,
                name: "",
                status: "",
                statusText: "",
                num: 0,
                time: "",
                nickTime: "",
                nick: "",
                nickFlag: true,
            },
        };
    },
    props: ["orderStatus"],
    mounted: function () {
        // console.log(this.orderStatus, 'ss');
        if (this.orderStatus && this.orderStatus.id) {
            this.data = this.orderStatus;
        }
    },
    methods: {
        handleOperate() {
            this.data.additional.handle(this.data)
        }
    }
};
</script>

<style lang="scss" scoped>
.order-status {
    width: 100%;
    padding: 0 20rpx;

    > view {
        display: flex;
        align-items: center;
        margin-top: 10rpx;

        text {
            min-width: calc(48% - 24rpx);
            padding: 10rpx;
            border: 1px solid #000;
            border-radius: 10rpx;
            font-size: 28rpx;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }

        text:last-child {
            margin-left: 4%;
        }
    }

    > view:last-child {
        margin-bottom: 10rpx;

        text {
            margin-left: 0;
        }
    }

    .margin-no {
        text {
            margin-left: 0 !important;
        }
    }

    .time {
        text {
            margin-left: 0 !important;
        }
    }

    .additional {
        display: flex;
        flex-direction: column;
        align-items: baseline;

        > view {
            width: 100%;
            display: flex;
            justify-content: space-between;
            margin-bottom: 10rpx;
        }

        > view:last-child {
            text:first-child {
                min-width: calc(68% - 24rpx);
            }

            text:last-child {
                min-width: calc(22% - 24rpx);
                max-width: calc(22% - 24rpx);
                text-align: center;
            }
        }
    }
}
</style>
