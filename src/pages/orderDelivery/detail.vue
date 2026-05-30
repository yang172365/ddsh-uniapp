<template>
    <view class="order-processing">
        <view class="content">
            <view class="name">
                <view>
                    <text>{{ data.name }}-{{ data.node.name }}-{{ data.node.content.name }}</text>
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
            <view class="search" v-if="searchMore">
                <view class="input">
                    <text>商品名称</text>
                    <u-input
                        placeholder="请输入商品名称"
                        v-model="searchData.name"
                        clearable
                        border="bottom"
                    ></u-input>
                </view>
                <view class="input">
                    <text>节点名称</text>
                    <u-input
                        placeholder="请输入节点名称"
                        v-model="searchData.node"
                        clearable
                        border="bottom"
                    ></u-input>
                </view>
                <view class="btn">
                    <button @click="handleSearch">搜索</button>
                    <button @click="handleReset">重置</button>
                </view>
            </view>
            <view class="status">
                <view
                    v-for="item in statusList"
                    :key="item.id"
                    :class="item.id === statusData ? 'show' : ''"
                    @click="hansdleStatus(item)"
                >
                    <text>{{ item.name }}</text>
                </view>
            </view>
            <view class="content-list" v-if="dataList.length > 0">
                <view class="item" v-for="item in dataList" :key="item.id">
                    <OrderHeader :orderHeader="item"></OrderHeader>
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
                node: {
                    content: {},
                },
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
                {
                    id: 5,
                    name: "更多",
                },
            ],
            time: "选择日期",
            showTime: false,
            searchMore: false,
            searchData: {
                name: "",
                node: "",
            },
            statusList: [
                {
                    id: 1,
                    name: "取货",
                },
                {
                    id: 2,
                    name: "到货",
                },
                {
                    id: 3,
                    name: "分拣",
                },
            ],
            statusData: 1,
            dataList: [],
            testList: [
                {
                    id: 1,
                    name: "名称1",
                    phone: "1377656324",
                    address: "新昌",
                    type: 1,
                    expand: true,
                    num: 5,
                    flag: true,
                    count: 11,
                    nameText: "商家商户名称",
                    children: [
                        {
                            id: 1,
                            name: "名称11",
                            phone: "1377656324",
                            address: "新昌",
                            type: 2,
                            expand: true,
                            num: 5,
                            flag: true,
                            count: 11,
                            nameText: "到货商户名称",
                            addressText: "到货商户地址",
                            children: [
                                {
                                    id: 1,
                                    name: "编号111",
                                    status: "3",
                                    statusText: "待发货",
                                    num: 3423,
                                    time: "2024-12-12",
                                    nickTime: "发货时间",
                                    nick: "商户名称",
                                    additional: {
                                        time: "2024-12-12",
                                        name: "服务门店名称1",
                                        code: 323241231,
                                        text: "取货",
                                        handle: this.handleOperate,
                                    },
                                },
                            ],
                        },
                    ],
                },
                {
                    id: 2,
                    name: "名称2",
                    phone: "1377656324",
                    address: "新昌",
                    type: 1,
                    expand: true,
                    num: 5,
                    flag: true,
                    count: 11,
                    nameText: "商家商户名称",
                    children: [
                        {
                            id: 2,
                            name: "名称22",
                            phone: "1377656324",
                            address: "新昌",
                            type: 2,
                            expand: true,
                            num: 5,
                            flag: true,
                            count: 11,
                            nameText: "到货商户名称",
                            addressText: "到货商户地址",
                            children: [
                                {
                                    id: 21,
                                    name: "编号221",
                                    status: "3",
                                    statusText: "待发货",
                                    num: 3423,
                                    time: "2024-12-12",
                                    nickTime: "发货时间",
                                    nickFlag: false,
                                    additional: {
                                        time: "2024-12-12",
                                        name: "服务门店名称21",
                                        code: 6556342,
                                        text: "取货",
                                        handle: this.handleOperate,
                                    },
                                },
                                {
                                    id: 22,
                                    name: "编号222",
                                    status: "3",
                                    statusText: "待发货",
                                    num: 3423,
                                    time: "2024-12-12",
                                    nickTime: "发货时间",
                                    nickFlag: false,
                                    additional: {
                                        time: "2024-12-12",
                                        name: "服务门店名称22",
                                        code: 321213,
                                        text: "取货",
                                        handle: this.handleOperate,
                                    },
                                },
                            ],
                        },
                    ],
                },
            ],
        };
    },
    components: {
        OrderHeader,
    },
    onLoad(options) {
        console.log('ssss', options);
        let data = options.data
            ? JSON.parse(options.data)
            : {};
        this.data = data;
        this.dataList = this.testList;
    },
    mounted() {
        // let data = this.$route.query.data
        //     ? JSON.parse(this.$route.query.data)
        //     : {};
        // this.data = data;
        // this.dataList = this.testList;
        // console.log(this.data, "s");
    },
    methods: {
        handleCode() {
            console.log("扫一扫");
            // uni.scanCode({
            //     success: function (res) {
            //         console.log('扫一扫', res);
            //         console.log("条码类型：" + res.scanType);
            //         console.log("条码内容：" + res.result);
            //     },
            // });
        },
        handleHeader(val) {
            console.log(val);
            this.searchMore = false;
            if (val.id === 4) {
                this.showTime = true;
            } else if (val.id === 5) {
                this.searchMore = true;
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
        handleSearch() {
            console.log("搜索", this.searchData);
        },
        handleReset() {
            this.searchData = {
                name: "",
                node: "",
            };
            console.log("重置", this.searchData);
        },
        hansdleStatus(val) {
            // console.log(val, this.dataList);
            this.dataList = [];
            this.statusData = val.id;
        },
        handleOperate(val) {
            console.log(val, "取货-到货-分拣");
        },
    },
    watch: {
        statusData: {
            handler(newData, old) {
                if (newData === old) return;
                this.$nextTick(() => {
                    this.dataList = this.testList.map((item) => {
                        return {
                            ...item,
                            children: item.children.map((va) => {
                                return {
                                    ...va,
                                    children: va.children.map((data) => {
                                        return {
                                            ...data,
                                            additional: {
                                                ...data.additional,
                                                text:
                                                    newData === 3
                                                        ? "分拣"
                                                        : newData === 2
                                                        ? "到货"
                                                        : "取货",
                                                timeText:
                                                    newData === 3
                                                        ? "到货时间"
                                                        : "",
                                            },
                                        };
                                    }),
                                };
                            }),
                        };
                    });
                    // console.log(
                    //     newData,
                    //     "watch",
                    //     this.dataList[0].children[0].children[0].additional
                    // );
                });
            },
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

                text {
                    margin-right: 20rpx;
                }

                text:last-child {
                    margin-right: 0;
                }
            }

            text {
                height: 40rpx;
                border: 1px solid #000;
                padding: 10rpx;
                margin: 20rpx 0;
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

        .search {
            padding: 10rpx;

            .input {
                display: flex;
                align-items: center;
                margin-bottom: 10rpx;

                text {
                    width: 120rpx;
                }
            }

            .btn {
                display: flex;
                justify-content: end;
                margin-top: 20rpx;

                button {
                    height: 60rpx;
                    line-height: 60rpx;
                    padding: 0 16rpx;
                    font-size: 28rpx;
                    border: 1px solid #000;
                    border-radius: 10rpx;
                    background: none;
                    margin: 0 0 0 40rpx;
                }
            }
        }

        .status {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20rpx 30rpx;
            border-bottom: 1px solid #000;

            > view {
                display: flex;
                align-items: center;
                border: 1px solid #000;
                border-radius: 10rpx;
                padding: 6rpx 10rpx;

                .num {
                    display: block;
                    background: #ff7f00;
                    text-align: center;
                    border-radius: 50%;
                    margin-left: 4rpx;
                    scale: 0.8;
                    padding: 2rpx 10rpx;
                }
            }

            .show {
                background: #ff7f00;

                .num {
                    background: #fff;
                }
            }
        }

        .content-list {

            // .item ::v-deep .order-expand .order-header {
            //     border: 1px solid #000;
            //     width: calc(100% - 40rpx);
            //     margin: 0 20rpx;

            //     >view {
            //         padding: 0;
            //         margin-top: -1px;
            //     }

            //     >view:nth-child(2) {
            //         margin: 10rpx 0;
            //     }

            //     >view:last-child {
            //         margin-bottom: -1px;
            //     }

            //     >view text {
            //         margin-left: -1px;
            //     }

            //     >view text:last-child {
            //         margin-right: -1px;
            //     }

            //     .order-status {
            //         padding: 0;
            //         border: 1px solid #000;
            //         margin: 10rpx 0;

            //         view {
            //             margin-bottom: -1px;

            //             text {
            //                 margin: 0 -1px;
            //             }
            //         }

            //         view:first-child {
            //             justify-content: space-between;
            //             margin-top: -1px;
            //         }

            //         .additional {
            //             margin-bottom: 0;

            //             view:last-child {
            //                 margin-bottom: -1px;
            //                 margin-top: 10rpx;
            //             }
            //         }
            //     }
            // }
        }
    }
}
</style>
