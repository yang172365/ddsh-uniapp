<template>
    <view class="order-processing">
        <view class="content">
            <view class="content-list">
            <!--    <OrderHeader
                    v-for="item in dataList"
                    :key="item.id"
                    :orderHeader="item"
                ></OrderHeader> -->
                <view class="item">
                    <view class="top">
                         <!-- <image :src="data.image" mode="widthFix"></image> -->
                        <view>
                            <text>商品名称：{{ data.commodityName }}</text>
                            <text>合计：{{ data.childOrderCnt }}</text>
                        </view>
                    </view>
                    <view
                        class="spec"
                        v-for="val in data.specsList"
                        :key="val.id"
                    >
                        <view class="text">
                            <view class="data">
                                <image :src="val.image" mode="widthFix"></image>
                                <view class="left">
                                    <view>
                                        <text
                                            :class="
                                                val.commodityType === 2
                                                    ? 'text-over'
                                                    : ''
                                            "
                                            >规格名称：{{ val.specsName }}</text
                                        >
                                        <text v-if="val.commodityType === 2"
                                            >半成品清单</text
                                        >
                                    </view>
                                    <view>
                                        <view>
                                            <text>规格：{{ val.specsNum }}</text>
                                            <text>单位：{{ val.unitName }}</text>
                                        </view>
                                        <view>
                                            <text>数量：{{ val.quantity }}</text>
                                            <!-- <text>合计：{{ val.count }}</text> -->
                                        </view>
                                    </view>
                                </view>
                            </view>
                        </view>
                        <text>备注：{{ val.text }}</text>
                        <view
                            class="list"
                            v-if="val.orderList && val.orderList.length > 0"
                        >
                            <view
                                class="list-item"
                                v-for="item in val.orderList"
                                :key="item.id"
                            >
                                <view>
                                    <text>下单时间：{{ item.startTime }}</text>
                                    <text>完成时间：{{ item.endTime }}</text>
                                </view>
                                <view>
                                    <text>操作人员：{{ item.nick }}</text>
                                    <text>联系方式：{{ item.phone }}</text>
                                </view>
                                <view class="order-text">
                                    <view>
                                        <text>订单编号：{{ item.number }}</text>
                                        <text>订单状态：{{ item.status }}</text>
                                    </view>
                                    <view>
                                        <text>口袋号：{{ item.code }}</text>
                                        <text>数量：{{ item.num }}</text>
                                    </view>
                                </view>
                                <view>
                                    <text>操作时间{{ item.time }}</text>
                                    <view>
                                        <button @click="handleCancel(item)">
                                            作废
                                        </button>
                                    </view>
                                </view>
                                <view>
                                    <text
                                        >服务门店商户名称：{{ item.name }}</text
                                    >
                                    <text>口袋号：{{ item.nameCode }}</text>
                                </view>
                            </view>
                        </view>
                    </view>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
import OrderHeader from "@/components/OrderHeader";

export default {
    data() {
        return {
            data: {
                id: 1,
                time: "",
                image: "/static/profile.jpg",
                name: "",
                count: 0,
                specList: [],
            },
        };
    },
    components: {
        OrderHeader,
    },
    onLoad(options) {
        console.log("ssss", options.data);
        this.data = options.data ? JSON.parse(options.data) : {};
		
        // this.data = {
        //     ...data,
        //     specList: data.specList.map((item, index) => {
        //         return {
        //             ...item,
        //             orderList: [
        //                 {
        //                     id: index + 1,
        //                     startTime: "2024-12-12",
        //                     endTime: "2024-12-13",
        //                     nick: "人员" + (index + 1),
        //                     phone: 13422131,
        //                     num: index + 10,
        //                     number: 321132,
        //                     status: 1,
        //                     code: 213312123,
        //                     time: "2024-12-12",
        //                     name: "服务门店" + (index + 1),
        //                     nameCode: 132321,
        //                 },
        //             ],
        //         };
        //     }),
        // };
    },
    mounted() {
        // let data = this.$route.query.data
        //     ? JSON.parse(this.$route.query.data)
        //     : {};
        // this.data = {
        //     ...data,
        //     specList: data.specList.map((item, index) => {
        //         return {
        //             ...item,
        //             orderList: [
        //                 {
        //                     id: index + 1,
        //                     startTime: "2024-12-12",
        //                     endTime: "2024-12-13",
        //                     nick: "人员" + (index + 1),
        //                     phone: 13422131,
        //                     num: index + 10,
        //                     number: 321132,
        //                     status: 1,
        //                     code: 213312123,
        //                     time: "2024-12-12",
        //                     name: "服务门店" + (index + 1),
        //                     nameCode: 132321,
        //                 },
        //             ],
        //         };
        //     }),
        // };
        // console.log(data, "s");
    },
    methods: {
        handleCancel(val) {
            console.log("作废", val);
        },
    },
};
</script>

<style lang="scss" scoped>
.order-processing {
    .content {
        width: 100%;

        .content-list {
            .item {
                margin-bottom: 20rpx;

                .top {
                    display: flex;
                    align-items: end;
                    border-bottom: 1px solid #000;

                    image {
                        width: 120rpx;
                    }

                    view {
                        display: flex;
                        justify-content: space-between;
                        flex: 1;
                        margin: 0 20rpx -2rpx;
                        overflow: hidden;

                        text {
                            display: block;
                            max-width: fit-content;
                            border: 1px solid #000;
                            padding: 6rpx;
                            overflow: hidden;
                            white-space: nowrap;
                            text-overflow: ellipsis;
                        }
                    }
                }

                .spec {
                    text {
                        border: 1px solid #000;
                        padding: 6rpx;
                    }

                    > text {
                        display: block;
                        width: 100%;
                        background: #facd91;
                        padding: 10rpx;
                        border: none;
                        overflow: hidden;
                        white-space: nowrap;
                        text-overflow: ellipsis;
                    }

                    .text {
                        .data {
                            display: flex;
                            align-items: center;

                            image {
                                width: 140rpx;
                            }

                            .left {
                                flex: 1;
                                margin: 0 30rpx;
                                overflow: hidden;

                                > view:first-child {
                                    display: flex;
                                    justify-content: space-between;
                                    margin-bottom: 20rpx;

                                    text {
                                        width: fit-content;
                                        display: block;
                                        height: 46rpx;
                                        line-height: 52rpx;
                                        padding: 0 6rpx 6rpx;
                                        max-width: 90%;
                                        overflow: hidden;
                                        white-space: nowrap;
                                        text-overflow: ellipsis;
                                    }

                                    .text-over {
                                        max-width: 60%;
                                    }
                                }

                                > view:last-child {
                                    display: flex;
                                    justify-content: space-between;
                                    padding-bottom: 6rpx;
                                }
                            }
                        }
                    }

                    .list {
                        .list-item {
                            margin: 0 30rpx 30rpx;
                            border: 1px solid #000;

                            > view {
                                display: flex;
                                justify-content: space-between;
                                align-items: center;
                                margin-bottom: 10rpx;

                                text:first-child {
                                    margin-left: -1px;
                                }

                                text:last-child {
                                    margin-right: -1px;
                                }
                            }

                            > view:first-child {
                                text {
                                    margin-top: -1px;
                                }
                            }

                            > view:last-child {
                                margin-bottom: 0;

                                text {
                                    margin-bottom: -1px;
                                }
                            }

                            .order-text {
                                flex-direction: column;
                                margin: 0 30rpx 10rpx;

                                > view {
                                    display: flex;
                                    justify-content: space-between;
                                    width: 100%;
                                }

                                > view:first-child {
                                    margin-bottom: 10rpx;
                                }
                            }

                            button {
                                height: 60rpx;
                                line-height: 60rpx;
                                padding: 0 16rpx;
                                font-size: 28rpx;
                                border: 1px solid #000;
                                background: none;
                                margin-right: -1px;
                            }
                        }
                    }
                }
            }
        }
    }
}
</style>
