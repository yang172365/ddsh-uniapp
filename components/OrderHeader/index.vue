<template>
    <view class="order-header">
        <view class="top" :class="data.node ? 'top-no' : ''">
            <text>{{data.nameText ? data.nameText : '服务门店商户名称'}} : {{ data.name }}</text>
            <text @click="handlePhone">联系商家</text>
            <text class="node" v-if="data.node">{{ data.node }}</text>
        </view>
        <view class="bottom">
            <text>{{data.addressText ? data.addressText : '商家地址'}} : {{ data.name }}</text>
            <text @click="handleAddress">导航</text>
        </view>
        <view class="name" v-if="data.expand">
            <text class="num" v-if="data.num">共{{ data.num }}单</text>
            <button v-if="data.flag" @click="handleExpand">
                {{ data.expandFlag ? "收起" : "展开" }}
            </button>
        </view>
        <view class="content" v-if="data.expandFlag">
            <OrderExpand :orderExpand="data"> </OrderExpand>
        </view>
        <view class="content" v-if="orderFlag">
            <OrderStatus :orderStatus="data.children[0]"></OrderStatus>
            <OrderButton :orderButton="data.children[0]"></OrderButton>
        </view>
    </view>
</template>

<script>
import OrderStatus from "@/components/OrderStatus";
import OrderButton from "@/components/OrderButton";

export default {
    data() {
        return {
            data: {
                id: 1,
                name: "",
                phone: "",
                node: "",
                num: 0,
                address: "",
                flag: false,
                expand: false,
                children: [],
                nameText: "",
                addressText: "",
            },
            expandFlag: false,
            orderFlag: false,
        };
    },
    props: ["orderHeader"],
    components: {
        OrderExpand: () => import("@/components/OrderExpand/index.vue"),
        OrderStatus,
        OrderButton,
    },
    mounted: function () {
        // console.log(this.orderHeader, 'ss');
        if (this.orderHeader && this.orderHeader.id) {
            if (this.orderHeader.headerData) {
                this.data = this.orderHeader;
                this.orderFlag = true;
            } else {
                this.data = this.orderHeader;
                this.orderFlag = false;
            }
        }
    },
    methods: {
        handlePhone() {
            // this.$modal.alert('商家手机号为：' + this.data.phone, '联系商家')
            // uni.makePhoneCall({
            //     phoneNumber: this.data.phone,
            // });
        },
        handleAddress() {
            console.log("导航");
        },
        handleExpand() {
            this.data = {
                ...this.data,
                expandFlag: !this.data.expandFlag,
            };
            // console.log(this.data);
        },
    },
};
</script>

<style lang="scss" scoped>
.order-header {
    width: 100%;

    > view {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 20rpx;
        // background: #F59A23;

        text {
            width: calc(22% - 24rpx);
            padding: 10rpx;
            border: 2rpx solid #000;
            border-radius: 10rpx;
            font-size: 28rpx;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }

        text:first-child {
            width: calc(68% - 24rpx);
            // max-width: fit-content;
        }

        text:nth-child(2) {
            text-align: center;
        }

        .node {
            text-align: center;
        }

        button {
            width: calc(22% - 24rpx);
            height: 62rpx;
            line-height: 40rpx;
            padding: 10rpx;
            font-size: 28rpx;
            border: 1px solid #000;
            border-radius: 10rpx;
            background: none;
            margin: 0 0 0 20rpx;
        }

        .num {
            text-align: center;
        }
    }

    > view:first-child {
        padding: 10rpx 20rpx;
    }

    .top-no {
        justify-content: normal;
        text:first-child {
            width: calc(46% - 24rpx);
        }

        text:nth-child(2) {
            margin: 0 5%;
        }
    }

    .name {
        display: flex;
        padding: 10rpx 20rpx;

        text {
            width: calc(22% - 24rpx) !important;
        }
    }

    .content {
        display: flex;
        flex-direction: column;
        background: none;
        padding: 0;
        margin: 0 20rpx;
    }
}
</style>
