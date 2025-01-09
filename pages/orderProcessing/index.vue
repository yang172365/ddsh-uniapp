<template>
    <view class="order-processing">
        <view class="content">
            <view class="name">
                <view>
                    <text>{{ data.name }}</text>
                    <text @click="handleOperate">操作</text>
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
                    <text>商家名称</text>
                    <u-input
                        placeholder="请输入商家名称"
                        v-model="searchData.name"
                        clearable
                        border="bottom"
                    ></u-input>
                </view>
                <view class="input">
                    <text>口袋号{{ searchData.num }}</text>
                    <u-input
                        placeholder="请输入口袋号"
                        v-model="searchData.num"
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
                    <text class="num" v-if="item.num">{{ item.num }}</text>
                </view>
            </view>
            <view class="content-list">
                <view v-for="item in dataList" :key="item.id">
                    <OrderHeader
                        :orderHeader="item"
                        v-if="item.headerData"
                    ></OrderHeader>
                    <view v-else>
                        <OrderStatus :orderStatus="item"></OrderStatus>
                        <OrderButton
                            :orderButton="item"
                            v-if="item.buttonList && item.buttonList.length > 0"
                        ></OrderButton>
                    </view>
                </view>
            </view>
            <u-picker
                :show="showPicker"
                :columns="columns"
                keyName="name"
                @confirm="handleConfirm"
                @cancel="handleConfrim"
            ></u-picker>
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
                num: "",
            },
            statusList: [
                {
                    id: 1,
                    name: "待支付",
                    num: 1,
                },
                {
                    id: 2,
                    name: "待处理",
                },
                {
                    id: 3,
                    name: "待发货",
                    num: 1,
                },
                {
                    id: 4,
                    name: "待取货",
                },
                {
                    id: 5,
                    name: "已完成",
                    num: 1,
                },
            ],
            statusData: 1,
            dataList: [
                {
                    id: 1,
                    name: "编号1",
                    status: "3",
                    statusText: "待发货",
                    num: 3423,
                    time: "2024-12-12",
                    nick: "商户名称",
                    nickTime: "发货时间",
                    // headerData: {
                    //     id: 1,
                    //     name: "名称1",
                    //     phone: "1377656324",
                    //     address: "新昌",
                    //     type: 1,
                    //     children: [
                    //         {
                    //             id: 1,
                    //             name: "编号1",
                    //             status: "3",
                    //             statusText: '待发货',
                    //             num: 3423,
                    //             time: "2024-12-12",
                    //             nickTime: "发货时间",
                    //             nick: '商户名称',
                    //         },
                    //     ],
                    // },
                },
                {
                    id: 2,
                    name: "编号2",
                    status: "2",
                    statusText: "待处理",
                    num: 3423,
                    time: "2024-12-12",
                    nickTime: "理货时间",
                    nick: "商户名称",
                    buttonList: [
                        {
                            id: 1,
                            name: "打印",
                            handle: this.handlePrint,
                        },
                        {
                            id: 2,
                            name: "理货完成",
                            handle: this.handleTallyCompleted,
                        },
                        {
                            id: 3,
                            name: "理单完成",
                            handle: this.handleOrderProcessingCompleted,
                        },
                    ],
                },
                {
                    id: 3,
                    name: "编号3",
                    status: "1",
                    statusText: "待支付",
                    num: 3423,
                    time: "2024-12-12",
                    nickTime: "理货时间",
                    nick: "商户名称",
                    buttonList: [
                        {
                            id: 1,
                            name: "打印",
                            handle: this.handlePrint,
                        },
                        {
                            id: 2,
                            name: "支付",
                            handle: this.handlePayment,
                        },
                    ],
                },
                {
                    id: 4,
                    name: "编号4",
                    status: "4",
                    statusText: "待取货",
                    num: 3423,
                    time: "2024-12-12",
                    nickTime: "理货时间",
                    nick: "商户名称",
                    buttonList: [
                        {
                            id: 1,
                            name: "打印",
                            handle: this.handlePrint,
                        },
                        {
                            id: 2,
                            name: "取货",
                            handle: this.handleSendOutGood,
                        },
                    ],
                },
            ],
            showPicker: false,
            pickerData: {},
            columns: [
                [
                    {
                        id: 1,
                        name: "七星街道商户",
                    },
                    {
                        id: 2,
                        name: "八里桥道商户",
                    },
                ],
            ],
        };
    },
    components: {
        OrderHeader,
        OrderStatus,
        OrderButton,
    },
    onLoad(options) {
        console.log('ssss', options);
        let data = options.data
            ? JSON.parse(options.data)
            : {};
        this.data = data;
    },
    mounted() {
        // console.log(this.data, 'sssssssss', this.$route, this);
        // let data = this.$route.query.data
        //     ? JSON.parse(this.$route.query.data)
        //     : {};
        // this.data = data;
    },
    methods: {
        handleOperate() {
            this.$tab.navigateTo(
                "/pages/operate/index?data=" + JSON.stringify(this.data)
            );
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
                num: "",
            };
            console.log("重置", this.searchData);
        },
        handlePrint(val) {
            console.log("打印", val);
        },
        handlePayment(val) {
            console.log("支付", val);
        },
        handleTallyCompleted(val) {
            console.log("理货完成", val);
        },
        handleOrderProcessingCompleted(val) {
            console.log("理单完成", val);
        },
        handleSendOutGoods(val) {
            console.log("发货", val);
        },
        handleSendOutGood(val) {
            this.showPicker = true; // 有多个商家符合且无人点击发货就需要选择商家
            console.log("取货", val);
        },
        hansdleStatus(val) {
            this.statusData = val.id;
        },
        handleConfirm(val) {
            this.pickerData = val.value[0];
            this.showPicker = false;
        },
        handleConfrim() {
            this.showPicker = false;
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

                text:first-child {
                    margin-right: 20rpx;
                    max-width: 440rpx;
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
            width: 20rpx;
            height: 18rpx;
            border-radius: 50%;
            padding: 8rpx 0 0 6rpx;
            font-size: 18rpx;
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
            padding: 0 20rpx;

            > view {
                padding: 20rpx 0;
                border-bottom: 1px solid #000;
            }

            > view:last-child {
                border-bottom: none;
            }
        }
    }
}
</style>
