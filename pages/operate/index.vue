<template>
    <view class="order-processing">
        <view class="content">
            <view class="name">
                <view>
                    <text>{{ data.name }}</text>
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
            <view class="status">
                <view
                    v-for="item in sortList"
                    :key="item.id"
                    :class="sortData === item.id ? 'show' : ''"
                    @click="hansdleSort(item.id)"
                >
                    <text>{{ item.name }}</text>
                </view>
            </view>
            <view class="content-list">
                <OrderHeader
                    v-for="item in dataList"
                    :key="item.id"
                    :orderHeader="item"
                    v-if="statusData !== 1"
                ></OrderHeader>
                <view
                    v-if="statusData === 1"
                    class="item"
                    v-for="item in dataList"
                    :key="item.id"
                >
                    <view class="top" @click="handleGoodsDetail(item, 1)">
                        <image :src="item.image" mode="widthFix"></image>
                        <view>
                            <view class="time" v-if="sortData === 3">
                                <text>理货时间：{{ item.time }}</text>
                            </view>
                            <view>
                                <text>商品名称：{{ item.name }}</text>
                                <text>合计：{{ item.count }}</text>
                            </view>
                        </view>
                    </view>
                    <view
                        class="spec"
                        v-for="val in item.specList"
                        :key="val.id"
                    >
                        <view class="text">
                            <view class="data">
                                <image
                                    :src="val.image"
                                    mode="widthFix"
                                    @click="handleGoodsDetail(item, 2, val.id)"
                                ></image>
                                <view class="left">
                                    <view>
                                        <text
                                            :class="
                                                val.status === 2
                                                    ? 'text-over'
                                                    : ''
                                            "
                                            >规格名称：{{ val.name }}</text
                                        >
                                        <text v-if="val.status === 2"
                                            >半成品清单</text
                                        >
                                    </view>
                                    <view>
                                        <view>
                                            <text>规格：{{ val.spec }}</text>
                                            <text>单位：{{ val.unit }}</text>
                                        </view>
                                        <view>
                                            <text>数量：{{ val.num }}</text>
                                            <!-- <text>合计：{{ val.count }}</text> -->
                                        </view>
                                    </view>
                                </view>
                            </view>
                        </view>
                        <text>备注：{{ val.text }}</text>
                        <view class="btn">
                            <button @click="handleCancel(item)">作废</button>
                            <button @click="handleCargo(item)">理货</button>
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
            data: {},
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
            },
            statusList: [
                {
                    id: 1,
                    name: "理货",
                },
                {
                    id: 2,
                    name: "理单",
                },
                {
                    id: 3,
                    name: "发货",
                },
            ],
            statusData: 1,
            sortList: [],
            soerArr: [
                {
                    id: 1,
                    name: "按商品数量排序",
                },
                {
                    id: 2,
                    name: "按客户服务商户排序",
                },
                {
                    id: 3,
                    name: "按时间排序",
                },
            ],
            sortData: 1,
            dataList: [],
        };
    },
    components: {
        OrderHeader,
    },
    onLoad(options) {
        console.log("ssss", options);
        let data = options.data ? JSON.parse(options.data) : {};
        this.data = data;
        this.handleSortData();
    },
    mounted() {
        // let data = this.$route.query.data
        //     ? JSON.parse(this.$route.query.data)
        //     : {};
        // this.data = data;
        // this.handleSortData();
        // console.log(this.data, "s");
    },
    methods: {
        handleSortData() {
            if (this.statusData === 1) {
                this.sortList = this.soerArr.filter((item) => item.id !== 2);
                this.dataList = [
                    {
                        id: 1,
                        time: "2024-12-12",
                        image: "/static/profile.jpg",
                        name: "商品名称1",
                        count: 11,
                        specList: [
                            {
                                id: 11,
                                image: "/static/profile.jpg",
                                name: "规格名称1",
                                spec: "规格",
                                num: 11,
                                count: 32,
                                unit: "kg",
                                text: "备注1",
                                status: 1,
                            },
                            {
                                id: 12,
                                image: "/static/profile.jpg",
                                name: "规格名称2",
                                spec: "规格",
                                num: 12,
                                count: 32,
                                unit: "kg",
                                text: "备注2",
                                status: 2,
                            },
                        ],
                    },
                    {
                        id: 2,
                        time: "2024-12-16",
                        image: "/static/profile.jpg",
                        name: "商品名称2",
                        count: 11,
                        specList: [
                            {
                                id: 21,
                                image: "/static/profile.jpg",
                                name: "规格名称21",
                                spec: "规格",
                                num: 21,
                                count: 32,
                                unit: "kg",
                                text: "备注21",
                                status: 1,
                            },
                            {
                                id: 22,
                                image: "/static/profile.jpg",
                                name: "规格名称22",
                                spec: "规格",
                                num: 22,
                                count: 32,
                                unit: "kg",
                                text: "备注22",
                                status: 1,
                            },
                        ],
                    },
                ];
            } else {
                this.sortList = this.soerArr.filter((item) => item.id !== 1);
                this.dataList = [
                    {
                        id: 1,
                        name: "名称1",
                        phone: "1377656324",
                        address: "新昌",
                        type: 3,
                        expand: true,
                        num: 5,
                        flag: true,
                        count: 11,
                        children: [
                            {
                                id: 1,
                                name: "编号1",
                                status: "3",
                                statusText: "待发货",
                                num: 3423,
                                time: "2024-12-12",
                                nickTime: "发货时间",
                                nick: "商户名称",
                                buttonList: [
                                    {
                                        id: 1,
                                        name: "打印",
                                        handle: this.handlePrint,
                                    },
                                    {
                                        id: 2,
                                        name: "完成",
                                        handle: this.handleComplete,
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
                        type: 3,
                        expand: true,
                        num: 5,
                        flag: true,
                        count: 11,
                        children: [
                            {
                                id: 21,
                                name: "编号1",
                                status: "3",
                                statusText: "待发货",
                                num: 3423,
                                time: "2024-12-12",
                                nickTime: "发货时间",
                                nick: "商户名称",
                                buttonList: [
                                    {
                                        id: 1,
                                        name: "打印",
                                        handle: this.handlePrint,
                                    },
                                    {
                                        id: 2,
                                        name: "完成",
                                        handle: this.handleComplete,
                                    },
                                ],
                            },
                            {
                                id: 22,
                                name: "编号1",
                                status: "3",
                                statusText: "待发货",
                                num: 3423,
                                time: "2024-12-12",
                                nickTime: "发货时间",
                                nick: "商户名称",
                                buttonList: [
                                    {
                                        id: 1,
                                        name: "打印",
                                        handle: this.handlePrint,
                                    },
                                    {
                                        id: 2,
                                        name: "完成",
                                        handle: this.handleComplete,
                                    },
                                ],
                            },
                        ],
                    },
                ];
            }
            this.sortData = this.sortList[0].id;
        },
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
            };
            console.log("重置", this.searchData);
        },
        hansdleStatus(val) {
            this.statusData = val.id;
            this.handleSortData();
        },
        hansdleSort(val) {
            this.sortData = val;
        },
        handleGoodsDetail(val, index, id) {
            let data = {
                ...val,
                specList:
                    index === 2
                        ? val.specList.filter((item) => item.id === id)
                        : val.specList,
            };
            this.$tab.navigateTo(
                "/pages/operate/detail?data=" + JSON.stringify(data)
            );
        },
        handleCancel(val) {
            console.log("作废", val);
        },
        handleCargo(val) {
            console.log("理货", val);
        },
        handlePrint(val) {
            console.log("打印", val);
        },
        handleComplete(val) {
            console.log("完成", val);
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
                    margin-right: 20rpx;
                }
            }

            text {
                display: block;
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
            .item {
                margin-bottom: 20rpx;

                .top {
                    display: flex;
                    align-items: end;
                    border-bottom: 1px solid #000;
                    background: #ff7f00;

                    image {
                        width: 120rpx;
                    }

                    > view {
                        flex: 1;
                        margin: 0 20rpx -2rpx;
                        overflow: hidden;

                        view {
                            display: flex;
                            justify-content: space-between;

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

                        .time {
                            margin-bottom: 10rpx;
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
                        width: calc(100% - 20prx);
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

                    .btn {
                        display: flex;
                        justify-content: end;
                        padding: 10rpx 0;
                        border-top: 1px solid #000;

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
            }
        }
    }
}
</style>
