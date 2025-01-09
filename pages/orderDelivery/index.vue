<template>
    <view class="order-processing">
        <view class="content">
            <view class="name">
                <view>
                    <text>{{ data.name }}-{{ data.node.name }}</text>
                </view>
                <text @click="handleCode">扫一扫</text>
            </view>
            <view class="header">
                <u-tabs
                    :list="headerList"
                    lineWidth="48"
                    lineColor="#fff"
                    :activeStyle="{
                        color: '#fff',
                    }"
                    :inactiveStyle="{
                        color: '#ccc',
                    }"
                    itemStyle="height: 40px;"
                    @click="handleHeader"
                >
                </u-tabs>
                <u-calendar
                    :show="showTime"
                    @confirm="confirmTime"
                    @close="showTime = false"
                ></u-calendar>
            </view>
            <view class="content-list">
                <view class="item" v-for="item in dataList" :key="item.id">
                    <view>
                        <text @click="handleNode(item)">节点名称：{{ item.name }}</text>
                        <text @click="handleAddress(item)">导航</text>
                    </view>
                    <view>
                        <text>地址：{{ item.address }}</text>
                    </view>
                    <view>
                        <text>取货：{{ item.text }}</text>
                        <text>商家数量：{{ item.number }}</text>
                        <text>订单数量：{{ item.num }}</text>
                    </view>
                    <view>
                        <text>到货：{{ item.goodsText }}</text>
                        <text>商家数量：{{ item.goodsNumber }}</text>
                        <text>订单数量：{{ item.goodsNum }}</text>
                    </view>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            data: {
                node: {},
            },
            headerList: [
                {
                    id: 1,
                    name: "全部",
                    badge: {
                        value: 5,
                    },
                },
                {
                    id: 2,
                    name: "今日",
                    badge: {
                        value: 2,
                    },
                },
                {
                    id: 3,
                    name: "明日",
                    badge: {
                        value: 1,
                    },
                },
                {
                    id: 4,
                    name: "选择日期",
                },
            ],
            time: "选择日期",
            showTime: false,
            dataList: [
                {
                    id: 1,
                    name: "节点名称1",
                    address: "新昌",
                    text: "取货1",
                    number: 11,
                    num: 12,
                    goodsText: "到货1",
                    goodsNumber: 1,
                    goodsNum: 2,
                },
                {
                    id: 2,
                    name: "节点名称2",
                    address: "新昌",
                    text: "取货2",
                    number: 21,
                    num: 22,
                    goodsText: "到货2",
                    goodsNumber: 1,
                    goodsNum: 2,
                },
                {
                    id: 3,
                    name: "节点名称3",
                    address: "新昌",
                    text: "取货3",
                    number: 31,
                    num: 32,
                    goodsText: "到货3",
                    goodsNumber: 1,
                    goodsNum: 2,
                },
            ],
        };
    },
    onLoad(options) {
        console.log('ssss', options);
        let data = options.data
            ? JSON.parse(options.data)
            : {};
        this.data = data;
    },
    mounted() {
        // let data = this.$route.query.data
        //     ? JSON.parse(this.$route.query.data)
        //     : {};
        // this.data = data;
        // console.log(this.data, "s");
    },
    methods: {
        handleCode() {
            console.log("扫一扫");
        },
        handleHeader(val) {
            console.log(val);
            if (val.id === 4) {
                this.showTime = true;
            }
        },
        confirmTime(val) {
            console.log(val);
            let list = this.headerList.map((item) => {
                if (item.id === 4) {
                    return {
                        ...item,
                        name: val[0],
                    };
                } else {
                    return item;
                }
            });
            this.headerList = list;
            this.showTime = false;
        },
        handleNode(val) {
            let data = {
                ...this.data,
                node: {
                    ...this.data.node,
                    content: {
                        id: val.id,
                        name: val.name
                    },
                },
            };
            this.$tab.navigateTo(
                "/pages/orderDelivery/content?data=" + JSON.stringify(data)     
            );
        },
        handleAddress(val) {
            console.log("导航", val);
        },
    },
};
</script>

<style lang="scss" scoped>
.order-processing {
    .content {
        width: 100%;

        .name {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin: 0 20rpx;

            view {
                display: flex;
                max-width: 80%;

                text:first-child {
                    margin-left: 0;
                }
            }

            text {
                display: block;
                height: 40rpx;
                border: 1px solid #000;
                padding: 10rpx;
                margin: 20rpx 0 20rpx 20rpx;
                overflow: hidden;
                white-space: noWrap;
                text-overflow: ellipsis;
            }
        }

        .header {
            background: #000;
        }

        .header ::v-deep .u-tabs__wrapper__nav__item {
            width: 20%;
            height: 60rpx!important;
            padding: 0;
        }

        .header ::v-deep .u-tabs__wrapper__nav__item__text {
            font-size: 24rpx;
        }

        .header ::v-deep .u-badge--not-dot {
            padding: 2rpx 6rpx;
        }

        .header ::v-deep .u-badge--error {
            background: #ff7f00;
            color: #000;
        }

        .content-list {
            .item {
                margin-top: 50rpx;

                > view {
                    margin-bottom: 30rpx;

                    text {
                        height: 40rpx;
                        border: 1px solid #000;
                        padding: 10rpx;
                        margin: 20rpx 20rpx 20rpx 0;
                        overflow: hidden;
                        white-space: noWrap;
                        text-overflow: ellipsis;
                    }

                    text:last-child {
                        margin-right: 0;
                    }
                }
            }

            .item:last-child {
                margin-bottom: 50rpx;
            }
        }
    }
}
</style>
