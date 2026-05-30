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
				<u-tabs :list="headerList" lineWidth="48" lineColor="#fff" :activeStyle="{
                        color: '#fff',
                    }" :inactiveStyle="{
                        color: '#ccc',
                    }" itemStyle="height: 40px;" @click="handleHeader">
				</u-tabs>
				<u-calendar :show="showTime" @confirm="confirmTime" @close="showTime = false"></u-calendar>
			</view>
			<view class="search" v-if="searchMore">
				<view class="input">
					<text>商家名称</text>
					<u-input placeholder="请输入商家名称" v-model="searchData.name" clearable border="bottom"></u-input>
				</view>
				<view class="input">
					<text>口袋号{{ searchData.num }}</text>
					<u-input placeholder="请输入口袋号" v-model="searchData.num" clearable border="bottom"></u-input>
				</view>
				<view class="btn">
					<button @click="handleSearch">搜索</button>
					<button @click="handleReset">重置</button>
				</view>
			</view>
			<view class="status">
				<view v-for="item in statusList" :key="item.id" :class="item.id === statusData ? 'show' : ''"
					@click="hansdleStatus(item)">
					<text>{{ item.name }}</text>
					<text class="num" v-if="item.num">{{ item.num }}</text>
				</view>
			</view>
			<view class="content-list">
				<u-list @scrolltolower="scrolltolower">
					<view v-for="item in dataList" :key="item.id">
						<OrderStatus :orderStatus="item"></OrderStatus>
						<OrderButton :orderButton="item" v-if="item.buttonList && item.buttonList.length > 0">
						</OrderButton>
					</view>
					<view class="more" v-if="mFlag">
						暂无更多
					</view>
				</u-list>
				<!-- 	<view v-for="item in dataList" :key="item.id">
					<OrderHeader :orderHeader="item" v-if="item.headerData"></OrderHeader>
					<view v-else>
						<OrderStatus :orderStatus="item"></OrderStatus>
						<OrderButton :orderButton="item" v-if="item.buttonList && item.buttonList.length > 0">
						</OrderButton>
					</view>
				</view> -->
			</view>
			<u-picker :show="showPicker" :columns="columns" keyName="name" @confirm="handleConfirm"
				@cancel="handleConfrim"></u-picker>
			<u-popup :show="tidyshow" @close="tidyclose" @open="tidyopen" mode="center" :round="20">
				<view class="tidybox">
					<!-- <text>出淤泥而不染，濯清涟而不妖</text> -->
					<h4 style="margin-bottom: 10rpx;">备注(可以为空)</h4>
					<u--textarea style="margin-bottom: 30rpx;" v-model="tidyUpRemarkvalue"
						placeholder="请输入备注"></u--textarea>
					<view class="subtitle" @click="subClick">
						提交
					</view>
				</view>
			</u-popup>
		</view>
	</view>
</template>

<script>
	import OrderHeader from "@/components/OrderHeader";
	import OrderStatus from "@/components/OrderStatus";
	import OrderButton from "@/components/OrderButton";
	import {
		getchildOrderList,
		getChildOrderCount,
		getChildOrderDetailCount,
		printChildOrder,
		updateChildOrderTidyUpStatus,
		updateChildOrderShipment
	} from "@/api/system/userOrder"
	import {
		toast,
		showConfirm,
	} from '@/utils/common'
	export default {
		data() {
			return {
				data: {},
				headerList: [{
						id: 1,
						name: "全部",
						badge: {
							value: 0,
						},
					},
					{
						id: 2,
						name: "今日",
						badge: {
							value: 0,
						},
					},
					{
						id: 3,
						name: "明日",
						badge: {
							value: 0,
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
				mFlag: false,
				statusList: [{
						id: 1,
						name: "待支付",
						num: 0,
					},
					{
						id: 2,
						name: "待处理",
						num: 0,
					},
					{
						id: 3,
						name: "待发货",
						num: 0,
					},
					{
						id: 4,
						name: "待取货",
						num: 0,
					},
					{
						id: 7,
						name: "已完成",
						num: 0,
					},
				],
				statusData: 1,
				dataList: [],
				allTotal: 0,
				showPicker: false,
				pickerData: {},
				columns: [
					[{
							id: 1,
							name: "七星街道商户",
						},
						{
							id: 2,
							name: "八里桥道商户",
						},
					],
				],
				query: {
					pageSize: 10,
					pageNum: 1,
					merchantId: null,
					merchantOrderState: 1
				},
				queryA: {
					merchantId: null,
					dateType: null,
					selDate: null
				},
				tidyshow: false,
				tidyUpRemarkvalue: '',
				childOrderGoodsId: '',
				butype: ''
			};
		},
		components: {
			OrderHeader,
			OrderStatus,
			OrderButton,
		},
		onLoad(options) {
			console.log('ssss', options);
			let {
				merchantId
			} = options
			this.query.merchantId = merchantId
			this.queryA.merchantId = merchantId
			this.fucgetchildOrderList()
			this.fucgetChildOrderCount(merchantId)
			this.fucgetChildOrderDetailCount()
			// let data = options.data
			//     ? JSON.parse(options.data)
			//     : {};
			// this.data = data;
		},
		methods: {
			fucgetChildOrderCount(merchantId) {
				getChildOrderCount(merchantId).then(res => {
					if (res.code == 200) {
						this.headerList[0].badge.value = res.data.allCnt
						this.headerList[1].badge.value = res.data.todayCnt
						this.headerList[2].badge.value = res.data.tomorrowCnt
					}
				})
			},
			fucgetchildOrderList() {
				getchildOrderList(this.query).then(res => {
					if (res.code == 200) {
						// this.showPickerProcessing = true;
						res.rows.forEach(item => {
							if (item.merchantOrderState == 2) {
								item.buttonList = [{
										id: 1,
										name: "打印",
										handle: this.handlePrint,
									},
									// {
									// 	id: 2,
									// 	name: "理货完成",
									// 	handle: this.handleTallyCompleted,
									// },
									{
										id: 3,
										name: "理单完成",
										handle: this.handleOrderProcessingCompleted,

									}, {
										id: 4,
										name: "发货",
										handle: this.handleSendOutGoods,
									}
								]
							} else if (item.merchantOrderState == 3) {
								item.buttonList = [{
										id: 1,
										name: "打印",
										handle: this.handlePrint,
									},
									{
										id: 3,
										name: "发货",
										handle: this.handleSendOutGoods,
									}
								]
							}
						})
						this.dataList = this.dataList.concat(res.rows)
						this.allTotal = res.total
					}
				})
			},
			fucgetChildOrderDetailCount() {
				getChildOrderDetailCount(this.queryA).then(res => {
					if (res.code == 200) {
						this.statusList.forEach((item, index) => {
							if (index == 0) item.num = res.data.cnt1
							if (index == 1) item.num = res.data.cnt2
							if (index == 2) item.num = res.data.cnt3
							if (index == 3) item.num = res.data.cnt4
							if (index == 4) item.num = res.data.cnt8
						})
					}
				})
			},
			handleOperate() {
				this.$tab.navigateTo(
					"/pages/operate/index?merchantId=" + this.query.merchantId 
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
				this.queryA.dateType = val.id == 2 ? 1 : val.id == 3 ? 2 : null
				this.fucgetChildOrderDetailCount()
				this.query.dateType = val.id == 2 ? 1 : val.id == 3 ? 2 : null
				this.dataList = []
				this.query.pageNum = 1
				this.fucgetchildOrderList()
				if (val.id === 4) {
					this.showTime = true;
				} else if (val.id === 5) {
					this.searchMore = true;
				}
			},
			confirmTime(val) {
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
				this.queryA.selDate = val[0]
				this.fucgetChildOrderDetailCount()
				this.query.selDate = val[0]
				this.dataList = []
				this.query.pageNum = 1
				this.fucgetchildOrderList()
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

				showConfirm('是否确认打印').then(res => {
					printChildOrder({
						childOrderId: val.upId
					}).then(res => {
						if (res.code == 200) {
							toast('打印成功')
						}
					})
				})
			},
			handlePayment(val) {
				console.log("支付", val);
			},
			handleTallyCompleted(val) {
				console.log("理货完成", val);

			},
			tidyclose() {
				this.tidyshow = false
			},
			tidyopen() {
				this.tidyshow = true
			},
			subClick() {
				let api = this.butype == 'ld' ? updateChildOrderTidyUpStatus : updateChildOrderShipment
				api({
					childOrderId: this.childOrderGoodsId,
					tidyUpRemark: this.tidyUpRemarkvalue
				}).then(res => {
					console.log('res',res);
					if (res.code == 200) {
						console.log('哪里');
						this.tidyshow = false
						toast(this.butype == 'ld' ? '理单成功' : '发货成功')
						this.fucgetchildOrderList()
						this.fucgetChildOrderCount(this.query.merchantId )
						this.fucgetChildOrderDetailCount()
					}else{
						console.log('这里');
						this.tidyshow = false
						toast(res.msg)
					}
				}).catch(rev=>{
					this.tidyshow = false
					toast(rev)
				})
			},
			handleOrderProcessingCompleted(val) {
				console.log("理单完成", val);
				this.butype = 'ld'
				this.childOrderGoodsId = val.upId
				this.tidyshow = true
			},
			handleSendOutGoods(val) {
				console.log("发货", val);
				this.butype = 'fh'
				this.childOrderGoodsId = val.upId
				this.tidyshow = true
			},
			handleSendOutGood(val) {
				this.showPicker = true; // 有多个商家符合且无人点击发货就需要选择商家
				console.log("取货", val);
			},
			hansdleStatus(val) {
				this.statusData = val.id;
				this.query.merchantOrderState = val.id
				this.dataList = []
				this.query.pageNum = 1
				this.fucgetchildOrderList()
			},
			handleConfirm(val) {
				this.pickerData = val.value[0];
				this.showPicker = false;
			},
			handleConfrim() {
				this.showPicker = false;
			},
			scrolltolower() {
				if (this.dataList.length >= this.allTotal) {
					this.mFlag = true
				} else {
					this.query.pageNum++
					this.fucgetchildOrderList()
				}
			}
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
				height: 60rpx !important;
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

				>view {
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

				>view {
					padding: 20rpx 0;
					border-bottom: 1px solid #000;
				}

				>view:last-child {
					border-bottom: none;
				}
			}

			.tidybox {
				padding: 20rpx 30rpx;
				box-sizing: border-box;
				width: 80vw;
				height: 400rpx;

				.subtitle {
					text-align: center;
					width: 70%;
					height: 70rpx;
					background-color: #ff5918;
					border-radius: 30rpx;
					margin-top: 20rpx;
					color: white;
					font-size: 34rpx;
					line-height: 68rpx;
					font-weight: 600;
					margin: auto;
				}
			}
		}
	}
</style>