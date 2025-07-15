<template>
	<view class="container">
		<view class="hea-top">
			<view class="" @click="receive">
				领取
			</view>
			<view class="" @click="scanClick">
				扫一扫
			</view>
		</view>
		<view class="top-bu">
			<u-button type="warning" text="筛选" style="width: 30%;margin-top: 30rpx;" @click="fulterClick"
				color='#ff7f00'></u-button>
		</view>
		<view class="search">
			<view v-for="item in searchList" :key="item.id" :class="item.id === showSearch ? 'show' : ''">
				<text @click="handleClick(item.id)">{{item.text}}</text>
			</view>
		</view>
		<scroll-view class="scrlist" scroll-y="true" :show-scrollbar="false" scroll-with-animation
			@scrolltolower="scrolltolower">
			<view class="" style="padding: 10rpx 30rpx;" v-for="fans in fansList" :key="fans.orderId">
				<view class="cardbox">
					<view class="cardtop"></view>
					<view class="" style="padding:5rpx 25rpx">
						<view class="infoboxa">
							<view class="info-t">
								<view class="">
									优惠金名称
								</view>
								<view class="">
									{{fans.createName}}
								</view>
							</view>
							<view class="info-t">
								<view class="">
									上级
								</view>
								<view class="">
									{{fans.superiorName}}
								</view>
							</view>
							<view class="info-t" style="color: #ff7b00">
								<view class="">
									面额
								</view>
								<view class="">
									{{fans.discountGoldFaceValue}}
								</view>
							</view>
							<view class="info-t" style="color: #ff7b00">
								<view class="">
									价格
								</view>
								<view class="">
									{{fans.discountGoldPrice}}
								</view>
							</view>
							<view class="info-t">
								<view class="">
									数量
								</view>
								<view class="">
									{{showSearch==1? fans.cnt +'/'+fans.sum:fans.cnt}}
								</view>
							</view>
							<view class="info-t">
								<view class="">
									领取时间
								</view>
								<view class="">
									{{fans.receiveTime}}
								</view>
							</view>
							<view class="list-bu">
								<view style="width: 33.3%;" v-for="itema in buList" :key="itema.id"
									v-if="  itema.id ==2 ? fans.sum *1 >= 0 : true">
									<view class="list-t">
										<view @click="handlebuClick(itema.id,fans)">{{itema.text}}</view>
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="moret" v-if="mFlag">
				暂无更多
			</view>
		</scroll-view>

		<u-popup :show="tidyshow" @close="tidyclose" @open="tidyopen" mode="center" :round="20">
			<view class="tidybox">
				<h3>筛 选</h3>
				<u--form labelPosition="left" :model="form" ref="scanForm">
					<view class="">
						<u-form-item label="日期:" borderBottom @click="dataClick">
							<u--input v-model="form.keyTime" disabled disabledColor="#ffffff" placeholder="请选择日期"
								border="none"></u--input>
							<u-icon slot="right" name="arrow-right"></u-icon>
						</u-form-item>
						<u-form-item label="面额:" borderBottom>
							<u--input v-model="form.discountGoldFaceValue" type="number" placeholder="请输入面额"
								border="none"></u--input>
						</u-form-item>
						<u-form-item label="价格:" borderBottom>
							<u--input v-model="form.discountGoldPrice" type="number" placeholder="请输入价格"
								border="none"></u--input>
						</u-form-item>
						<u-form-item label="倍数:" borderBottom>
							<u--input v-model="form.discountGoldMultiple" type="number" placeholder="请输入倍数"
								border="none"></u--input>
						</u-form-item>
						<u-form-item label="名称:" borderBottom>
							<u--input v-model="form.createName" placeholder="请输入名称" border="none"></u--input>
						</u-form-item>
						<u-form-item label="绑定人:" borderBottom>
							<u--input v-model="form.bindName" placeholder="请输入绑定人" border="none"></u--input>
						</u-form-item>
					</view>
				</u--form>
				<view class="" style="display: flex;margin-bottom: 20rpx;">
					<u-button type="primary" text="查 询" style="width: 30%;margin-top: 30rpx;" @click="find"></u-button>
					<u-button type="primary" text="重 置" style="width: 30%;margin-top: 30rpx;" @click="reset"></u-button>
				</view>
			</view>
		</u-popup>
		<u-popup :show="tidyshowA" @close="tidycloseA" @open="tidyopenA" mode="center" :round="20">
			<view class="tidyboxA">
				<u-input style="margin-top: 30rpx;" v-model="tidyUpRemarkvalue"
					:placeholder="buid==1? '请输入领取码':'请输入发放数量'"></u-input>
				<view class="subtitle" @click="subClick">
					确定
				</view>
			</view>
		</u-popup>
		<u-popup :show="tidyshowB" @close="tidyshowB=false" @open="tidyshowB=true" mode="center" :round="20">
			<view class="tidyshowB">
				<view style="display: flex;justify-content: space-between;">
					<view style="width: 400rpx;word-break: break-all;">兑换码:{{exchangeTitle}}</view>
					<view class="copytitle" @click="copyClick">
						复制
					</view>
				</view>
				<view style="display: flex;justify-content: center;margin-top: 30rpx;">
					<canvas id="qrcode" canvas-id="qrcode" style="width: 200px;height: 200px;"></canvas>
				</view>
			</view>
		</u-popup>
		<u-popup :show="tidyshowC" @close="tidyshowC=false" @open="tidyshowC=true" mode="center" :round="20">
			<view class="tidyboxA">
				{{createName}},佣金详情
				<view style="display: flex;justify-content: space-between;">
					<view class="">
						平台佣金{{myDiscountInfo.discountGoldPlatformRate+'%'}}
					</view>
					<view class="">
						奖励佣金{{myDiscountInfo.discountGoldRewardRate+'%'}}
					</view>
				</view>
			</view>
		</u-popup>
		<u-calendar :show="calendarShow" :defaultDate="defaultDateMultiple" :minDate="minDate" :maxDate="maxDate"
			:monthNum="50" :mode="mode" @confirm="calendarconfirm" @close="calendarclose" :closeOnClickOverlay="true"
			:allowSameDay="true"></u-calendar>
	</view>
</template>

<script>
	import {
		getMyDiscountGoldList,
		receiveDiscountGold,
		getDiscountGoldGrantCode,
		myDiscountGoldCommission
	} from "@/api/system/userOrder"
	import UQRCode from '@uqrcode/js';
	const d = new Date()
	const year = d.getFullYear()
	let month = d.getMonth() + 1
	month = month < 10 ? `0${month}` : month
	const date = d.getDate()
	export default {
		data() {
			return {
				form: {
					pageNum: 1,
					pageSize: 10,
					discountGoldFaceValue: '',
					discountGoldPrice: '',
					discountGoldMultiple: '',
					createName: '',
					bindName: '',
					queryType: 1,
					startTime: '',
					endTime: '',
					keyTime: ''
				},
				tidyshow: false,
				tidyshowA: false,
				tidyshowB: false,
				tidyshowC: false,
				calendarShow: false,
				defaultDateMultiple: [],
				minDate: `${year-2}-${1}-${1}`,
				maxDate: `${year}-${month}-${date}`,
				mode: 'range',
				searchList: [{
						id: 1,
						text: '我的'
					},
					{
						id: 2,
						text: '发放记录'
					},
					{
						id: 3,
						text: '绑定记录'
					},
					{
						id: 4,
						text: '历史记录'
					},
				],
				showSearch: 1,
				fansList: [],
				allTotal: 0,
				mFlag: false,
				tidyUpRemarkvalue: '',
				buid: 1,
				buList: [{
						id: 1,
						text: '查看详情'
					},
					{
						id: 2,
						text: '分发'
					},
					{
						id: 3,
						text: '佣金'
					},
				],
				discountGoldCreateId: '',
				createName: '',
				myDiscountInfo: {},
				exchangeTitle: ''
			}
		},
		onLoad() {
			this.fncgetMyDiscountGoldList()
		},
		methods: {
			fncgetMyDiscountGoldList() {
				getMyDiscountGoldList(this.form).then(res => {
					this.fansList = this.fansList.concat(res.rows)
					this.alltotal = res.total
				})
			},
			dataClick() {
				this.tidyshow = false
				this.calendarShow = true
			},
			calendarconfirm() {
				this.defaultDateMultiple = e
				this.form.keyTime = e[0] + ' - ' + e[e.length - 1]
				this.form.startTime = e[0]
				this.form.endTime = e[e.length - 1] + ' 23:59:59'
				this.calendarclose()
			},
			calendarclose() {
				this.tidyshow = true
				this.calendarShow = false
			},
			find() {
				this.form.pageNum = 1
				this.fansList = []
				this.tidyshow = false
				this.fncgetMyDiscountGoldList()
			},
			reset() {
				this.form.keyTime = ''
				this.form.startTime = ''
				this.form.endTime = ''
				this.form.discountGoldFaceValue = ''
				this.form.discountGoldPrice = ''
				this.form.discountGoldMultiple = ''
				this.form.createName = ''
				this.form.bindName = ''
				this.defaultDateMultiple = []
				this.find()
			},
			handleClick(id) {
				let buList = [{
						id: 1,
						text: '查看详情'
					},
					{
						id: 2,
						text: '分发'
					},
					{
						id: 3,
						text: '佣金'
					},

				]
				if (id != 1) {
					this.buList = buList.filter(item => item.id != 2)
				} else {
					this.buList = buList
				}
				this.showSearch = id
				this.form.pageNum = 1
				this.form.queryType = id
				this.mFlag = false
				this.fansList = []
				this.fncgetMyDiscountGoldList()
			},
			fansClick(item) {
				console.log(item);
			},
			fulterClick() {
				this.tidyshow = true
			},
			tidyclose() {
				this.tidyshow = false
			},
			tidyopen() {},
			tidycloseA() {
				this.tidyUpRemarkvalue = ''
				this.tidyshowA = false
			},
			tidyopenA() {},
			receive() {
				this.bind = 1
				this.tidyshowA = true
			},
			subClick() {
				if (this.buid == 1) {
					receiveDiscountGold(this.tidyUpRemarkvalue).then(res => {
						if (res.code == 200) {
							uni.showToast({
								title: '兑换成功',
								icon: 'none'
							})
							this.fansList = []
							this.tidyUpRemarkvalue = ''
							this.form.pageNum = 1
							this.tidyshowA = false
							this.fncgetMyDiscountGoldList()
						}
					})
				} else {
					let query = {
						discountGoldCreateId: this.discountGoldCreateId,
						grantCnt: this.tidyUpRemarkvalue
					}
					getDiscountGoldGrantCode(query).then(res => {
						if (res.code == 200) {
							this.tidyshow = false
							this.tidyshowB = true
							this.tidyUpRemarkvalue = ''
							this.exchangeTitle = res.msg
							this.$nextTick(() => {
								var qr = new UQRCode();
								qr.data = res.msg
								qr.size = 200;
								qr.make();
								var canvasContext = uni.createCanvasContext('qrcode',
									this); // 如果是组件，this必须传入
								qr.canvasContext = canvasContext;
								qr.drawCanvas();
							})
						}
					})
				}
			},
			scanClick() {
				let that = this
				uni.scanCode({
					scanType: ['qrCode'],
					onlyFromCamera: true, // 只允许从相机扫码
					success: (res) => {
						let resultmerchantLineId = '';
						let firstKey = '';
						try {
							const parsed = JSON.parse(res.result);
							if (parsed && parsed.msg) {
								resultmerchantLineId = parsed.msg;
							}
							const keys = Object.keys(parsed || {});
							firstKey = keys[1] || '';
						} catch {
							resultmerchantLineId = res.result;
							firstKey = '';
						}
						receiveDiscountGold(resultmerchantLineId).then(res => {
							if (res.code == 200) {
								uni.showToast({
									title: '兑换成功',
									icon: 'none'
								})
								that.fansList = []
								that.tidyUpRemarkvalue = ''
								that.form.pageNum = 1
								that.tidyshowB = false
								that.fncgetMyDiscountGoldList()
							}
						})
					},
					fail: (err) => {
						uni.showToast({
							title: "取消扫码",
							icon: "none",
						});
					},
				});

			},
			scrolltolower() {
				if (this.fansList.length < this.alltotal) {
					this.form.pageNum++
					this.fncgetMyDiscountGoldList()
				} else {
					this.mFlag = true
				}
			},
			handlebuClick(id, item) {
				if (id == 1) {
					uni.navigateTo({
						url: '/pages/mine/discounted/detail?discountGoldCreateId=' + item.discountGoldCreateId +
							'&queryType=' + this.form.queryType + '&discountGoldFaceValue=' + item
							.discountGoldFaceValue
					})
				} else if (id == 2) {
					this.discountGoldCreateId = item.discountGoldCreateId
					this.buid = 2
					this.tidyshowA = true
				} else {
					this.createName = item.createName
					let myquery = {
						discountGoldCreateId: item.discountGoldCreateId
					}
					myDiscountGoldCommission(myquery).then(res => {
						console.log(res);
						if (res.code == 200) {
							this.tidyshowC = true
							this.myDiscountInfo = res.data
						}
					})
				}
			},
			copyClick() {
				uni.setClipboardData({
					data: this.exchangeTitle,
					success: function() {
						uni.showToast({
							title: '复制成功',
							icon: 'none'
						})
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		display: flex;
		flex-direction: column;
		height: 93vh;

		.hea-top {
			padding-top: 20rpx;
			display: flex;
			justify-content: space-between;
			padding: 10rpx 30rpx;

			view {
				background: #ff7f00;
				padding: 20rpx 30rpx;
				color: white;
				border-radius: 20rpx;
			}
		}

		.top-bu {
			height: 100rpx;
			padding: 0 30rpx;
			display: flex;
			flex-flow: row wrap;
			justify-content: space-between;
			align-items: baseline;

			span {
				font-size: 36rpx;
				font-weight: 500;
				color: #f12729;
			}

			::v-deep .u-button {
				margin: 0;
			}
		}

		.search {
			display: flex;
			justify-content: space-between;
			align-items: center;
			height: 60rpx;
			background-color: white;
			padding: 20rpx 40rpx;
			top: 0;
			z-index: 100;
			margin-top: 20rpx;

			.show {
				color: #FA5151;
				position: relative;
			}

			.show::before {
				content: '';
				width: 80%;
				position: absolute;
				left: 50%;
				transform: translateX(-50%);
				bottom: -10rpx;
				border-bottom: 6rpx solid red;
				border-radius: 2rpx;
			}

			view {
				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 36rpx;
				color: #ccc;
			}
		}

		.scrlist {
			// height: calc(100vh - 380rpx);
			flex: 1;
			overflow-y: auto;
			// padding: 0 10rpx;
			box-sizing: border-box;
			margin-top: 20rpx;

			.cardbox {
				width: 100%;
				height: auto;
				background-color: #fff;
				padding-bottom: 30rpx;

				.cardtop {
					width: 100%;
					height: 10rpx;
					background-color: #e2a42b;
				}


				.infoboxa {
					color: #999;
					font-size: 29rpx;
					font-weight: 500;


					.info-t {
						display: flex;
						justify-content: space-between;
						align-items: center;
						height: 50rpx;

						.itedisicon {
							image {
								width: 50rpx;
								height: 50rpx;
								margin-left: 20rpx;
							}
						}
					}

					.list-bu {
						margin-top: 20rpx;
						display: flex;
						flex-flow: row;
						// justify-content: space-between;

						.list-t {
							width: 180rpx;
							text-align: center;
							background-color: #ff052a;
							font-size: 34rpx;
							line-height: 68rpx;
							border-radius: 30rpx;
							color: white;
							box-shadow: 0px 4px 8px rgba(255, 5, 42, 0.3);
						}
					}
				}

				.vtitleaddress {
					margin: 10rpx 0;
					font-size: 28rpx;
					font-weight: 500;
				}

				.dottedline {
					border-top: 1px solid #ccc;
					width: 100%;
					height: 0;
				}
			}


			.moret {
				text-align: center;
				color: #ccc;
				padding-bottom: 20rpx;
				padding-top: 20rpx;
				font-size: 24rpx;
			}
		}

	}

	.tidybox {
		height: auto;
		max-height: 80vh;
		width: 85vw;
		overflow-y: auto;
		padding: 40rpx 50rpx;
		box-sizing: border-box;
	}

	.tidyboxA {
		padding: 50rpx 40rpx;
		box-sizing: border-box;
		width: 80vw;
		min-height: 200rpx;
		height: auto;

		.subtitle {
			text-align: center;
			width: 30%;
			height: 70rpx;
			background-color: #ff5918;
			border-radius: 30rpx;
			margin-top: 20rpx;
			color: white;
			font-size: 34rpx;
			line-height: 68rpx;
			font-weight: 600;
			float: right;
			// margin: auto;
		}
	}

	.tidyshowB {
		padding: 50rpx 40rpx;
		box-sizing: border-box;
		width: 80vw;
		height: 600rpx;

		.copytitle {
			padding: 28rpx 30rpx;
			background-color: #FA5151;
			border-radius: 20rpx;
			// height: 50rpx;
			color: white;
		}
	}

	::v-deep .u-form-item__body__left {
		width: auto !important;
	}

	::v-deep .u-popup {
		flex: 0;
	}
</style>