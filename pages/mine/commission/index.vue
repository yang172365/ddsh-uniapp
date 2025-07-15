<template>
	<view class="container">
		<view class="" style="padding: 20rpx 30rpx;">
			<view class="fansinfo">
				<view class="fanscontent">
					<view class="">
						订单数量：{{user.num}}单
					</view>
					<view class="">
						累计收益：{{user.income}}
					</view>
				</view>
				<view class="fanscontent">
					<view class="">
						可提现金额：{{user.price}}
					</view>
				</view>
				<view class="fanscontent">
					<view class="">
						提现金额：{{user.oldPrice}}
					</view>
					<view class="" style="display: flex;">
						提现记录<u-icon name="arrow-right-double" color="#000" size="20"></u-icon>
					</view>
				</view>
			</view>
		</view>
		<view class="top-bu">
			<u-button type="warning" text="筛选" style="width: 30%;margin:10rpx 0;" @click="fulterClick"
				color='#ff7f00'></u-button>
		</view>

		<scroll-view class="scrlist" scroll-y="true" :show-scrollbar="false" scroll-with-animation
			@scrolltolower="scrolltolower">
			<view class="" style="padding: 10rpx 30rpx;" v-for="fans in fansList" :key="fans.orderCode">
				<view class="cardbox">
					<view class="cardtop"></view>
					<view class="" style="padding:5rpx 25rpx">
						<view class="infoboxa">
							<view class="info-t">
								<view class="">
									订单号
								</view>
								<view class="">
									{{fans.orderCode}}
								</view>
							</view>
							<view class="info-t">
								<view class="">
									下单时间
								</view>
								<view class="">
									{{fans.orderTime}}
								</view>
							</view>
							<view class="info-t">
								<view class="">
									核销时间
								</view>
								<view class="">
									{{fans.writeOffTime?fans.writeOffTime:''}}
								</view>
							</view>
							<view class="info-t">
								<view class="">
									粉丝名称
								</view>
								<view class="">
									{{fans.customerNickName}}
								</view>
							</view>
							<view class="info-t">
								<view class="">
									结算状态
								</view>
								<view class="">
									{{fans.settlementState==1?'待结算':fans.settlementState==2?'可结算':'已结算'}}
								</view>
							</view>
							<view class="info-t" style="color: #ff7b00">
								<view class="">
									收益
								</view>
								<view class="">
									{{fans.income}}
								</view>
							</view>
							<view class="questiontwo" v-if="fans.questionState==2">
								<image src="/static/images/sbwt.png"></image>
							</view>
							<!-- 	预留
						<view class="info-t" style="color: #ff7b00">
							<view class="">
								卡号
							</view>
							<view class="">
								{{fans.income}}
							</view>
						</view> -->

						</view>
					</view>
				</view>
			</view>
			<view class="moret" v-if="mFlag">
				暂无更多
			</view>
		</scroll-view>
		<u-popup :show="tidyshow" @close="tidyclose" @open="tidyopen" mode="center" :round="20">
			<view class="tidyboxA">
				<h3>筛 选</h3>
				<u--form labelPosition="left" :model="form" ref="scanForm">
					<view class="">
						<u-form-item label="下单时间:" borderBottom @click="dataClick(1)">
							<u--input v-model="form.keyTime" disabled disabledColor="#ffffff" placeholder="请选择下单时间"
								border="none"></u--input>
							<u-icon slot="right" name="arrow-right"></u-icon>
						</u-form-item>
						<u-form-item label="结算状态:" borderBottom @click="dataClick(2)">
							<u--input v-model="form.orderName" disabled disabledColor="#ffffff" placeholder="请选择结算状态"
								border="none"></u--input>
							<u-icon slot="right" name="arrow-right"></u-icon>
						</u-form-item>
					</view>
				</u--form>
				<view class="" style="display: flex;margin-bottom: 20rpx;">
					<u-button type="primary" text="查 询" style="width: 30%;margin-top: 30rpx;" @click="find"></u-button>
					<u-button type="primary" text="重 置" style="width: 30%;margin-top: 30rpx;" @click="reset"></u-button>
				</view>
			</view>
		</u-popup>
		<u-calendar :show="calendarShow" :defaultDate="defaultDateMultiple" :minDate="minDate" :maxDate="maxDate"
			:monthNum="50" :mode="mode" @confirm="calendarconfirm" @close="calendarclose" :closeOnClickOverlay="true"
			:allowSameDay="true"></u-calendar>
		<u-picker :show="pickershow" ref="uPicker" keyName="label" :columns="pickercolumns" @confirm="pickerconfirm"
			@cancel="pickercancel"></u-picker>
	</view>
</template>

<script>
	import {
		getCommissionList
	} from "@/api/system/userOrder"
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
					keyTime: '',
					startTime: '',
					endTime: '',
					orderName: '',
					orderState: '',
				},
				alltotal: 0,
				allIncome: 0,
				mFlag: false,
				fansList: [],
				user: {
					num: 0,
					income: 0,
					price: 0,
					oldPrice: 0,
				},
				tidyshow: false,
				calendarShow: false,
				defaultDateMultiple: [],
				minDate: `${year-2}-${1}-${1}`,
				maxDate: `${year}-${month}-${date}`,
				mode: 'range',
				pickershow: false,
				pickercolumns: [
					[{
						label: '待生效',
						value: 1
					}, {
						label: '待结算',
						value: 2
					}, {
						label: '提现待确认',
						value: 3
					}, {
						label: '已结算',
						value: 4
					}]
				]
			}
		},
		onLoad() {
			console.log(1234);
			// if (query.dataJson) {
			// 	this.info = JSON.parse(decodeURIComponent(query.dataJson))
			// 	this.form.customerId = this.info.fansId
			// 	this.fansList = []
			this.fncgetCommissionList()
			// }
		},
		filters: {
			fliterOrderState(val) {
				let str = ''
				if (val == 1) {
					str = '待生效'
				} else if (val == 2) {
					str = '待结算'
				} else if (val == 3) {
					str = '提现待确认'
				} else if (val == 4) {
					str = '已结算'
				}
				return str
			}
		},
		methods: {
			fncgetCommissionList() {
				getCommissionList(this.form).then(res => {
					if (res.code == 200) {
						this.fansList = this.fansList.concat(res.rows)
						this.alltotal = res.total
						this.user.num = this.alltotal
						this.user.income = res.rows && res.rows.length ? res.rows[0].allIncome : 0
					}
				})
			},
			scrolltolower() {
				if (this.fansList.length < this.alltotal) {
					this.form.pageNum++
					this.fncgetCommissionList()
				} else {
					this.mFlag = true
				}
			},
			fulterClick() {
				this.tidyshow = true
			},
			tidyclose() {
				this.tidyshow = false
			},
			tidyopen() {},
			find() {
				this.form.pageNum = 1
				this.fansList = []
				this.tidyshow = false
				this.fncgetCommissionList()
			},
			reset() {
				this.form.keyTime = ''
				this.form.startTime = ''
				this.form.endTime = ''
				this.form.orderName = ''
				this.form.orderState = ''
				this.defaultDateMultiple = []
				this.find()
			},
			dataClick(type) {
				this.tidyshow = false
				if (type == 1) {
					this.calendarShow = true
				} else {
					this.pickershow = true
				}
			},
			calendarconfirm(e) {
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
			pickerconfirm(e) {
				console.log(e);
				this.form.orderName = e.value[0].label
				this.form.orderState = e.value[0].value
				this.pickercancel()
			},
			pickercancel() {
				this.tidyshow = true
				this.pickershow = false
			}
		}
	}
</script>


<style lang="scss" scoped>
	.container {
		display: flex;
		flex-direction: column;
		height: 93vh;
	}

	.fansinfo {
		box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
		width: 100%;
		background-color: white;
		border-radius: 30rpx;
		padding: 40rpx 30rpx;
		font-size: 29rpx;
		font-weight: 500;

		.fanscontent {
			display: flex;
			align-items: center;
			justify-content: space-between;
			height: 50rpx;
		}




	}

	.top-bu {
		height: 100rpx;
		padding: 0 30rpx;
		display: flex;
		flex-flow: row wrap;
		justify-content: space-between;
		align-items: baseline;

		::v-deep .u-button {
			margin: 0;
		}
	}

	.scrlist {
		// height: calc(100vh - 380rpx);
		flex: 1;
		overflow-y: auto;
		// padding: 0 10rpx;
		box-sizing: border-box;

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
				position: relative;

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

				.questiontwo {
					position: absolute;
					right: 30rpx;
					bottom: 20rpx;
					width: 180rpx;
					height: 180rpx;

					image {
						width: 100%;
						height: 100%;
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

	.tidyboxA {
		height: auto;
		max-height: 80vh;
		width: 85vw;
		overflow-y: auto;
		padding: 40rpx 50rpx;
		box-sizing: border-box;
	}

	::v-deep .u-form-item__body__left {
		width: auto !important;
	}

	::v-deep .u-popup {
		flex: 0;
	}
</style>