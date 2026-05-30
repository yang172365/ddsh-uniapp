<template>
	<view class="user-container">
		<view class="top-bu">
			<u-button type="warning" text="筛选" style="width: 30%;margin:10rpx 0;" @click="fulterClick"
				color='#ff7f00'></u-button>
		</view>
		<view class="list">
			<scroll-view class="scrlist" scroll-y="true" :show-scrollbar="false" scroll-with-animation
				@scrolltolower="scrolltolowerRight">
				<view class="" style="padding: 10rpx 30rpx;" v-for="item in dataList" :key="item.discountGoldCode">
					<view class="cardbox">
						<view class="cardtop"></view>
						<view class="" style="padding:5rpx 25rpx">
							<view class="infoboxa">
								<view class="info-t" style="color: #000;font-size: 32rpx;font-weight: 600;">
									<view class="">
										{{item.approveStatus==0?'待审批':item.approveStatus==1?'审批不通过':item.approveStatus==2?'已完成':'无需审批'}}
									</view>
								</view>
								<view class="info-t">
									<view class="">
										提现时间
									</view>
									<view class="">
										{{item.createTime}}
									</view>
								</view>
								<view class="info-t" style="color: #ff7b00">
									<view class="">
										金额
									</view>
									<view class="">
										{{item.commissionMoney}}
									</view>
								</view>
								<view class="info-t">
									<view class="">
										提现形式
									</view>
									<view class="">
										{{item.withdrawCashType==1?'提现':'转到余额'}}
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>
				<view class="moret" v-if="mFlag">
					暂无数据
				</view>
			</scroll-view>
		</view>
		<u-popup :show="tidyshow" @close="tidyclose" @open="tidyopen" mode="center" :round="20">
			<view class="tidyboxA">
				<h3>筛 选</h3>
				<u--form labelPosition="left" :model="formLine" ref="scanForm">
					<view class="">
						<u-form-item label="下单时间:" borderBottom @click="dataClick(1)">
							<u--input v-model="formLine.keyTime" disabled disabledColor="#ffffff" placeholder="请选择下单时间"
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
	</view>
</template>

<script>
	import {
		getWithdrawRecordList,
	} from "@/api/system/userOrder"
	const d = new Date()
	const year = d.getFullYear()
	let month = d.getMonth() + 1
	month = month < 10 ? `0${month}` : month
	const date = d.getDate()
	export default {
		data() {
			return {
				dataList: [],
				formLine: {
					pageNum: 1,
					pageSize: 10,
					startTime: '',
					endTime: '',
					keyTime: ''
				},
				allTotal: 0,
				mFlag: false,
				tidyshow: false,
				calendarShow: false,
				defaultDateMultiple: [],
				minDate: `${year-2}-${1}-${1}`,
				maxDate: `${year}-${month}-${date}`,
				mode: 'range',
			}
		},
		onLoad() {
			this.fncgetWithdrawRecordList()
		},
		methods: {
			fncgetWithdrawRecordList() {
				getWithdrawRecordList(this.formLine).then(res => {
					if (res.code == 200) {
						this.dataList = this.dataList.concat(res.rows)
						this.allTotal = res.total
					}
				})
			},
			search() {
				this.formLine.pageNum = 1
				this.dataList = []
				this.fncgetWithdrawRecordList()
				console.log(this.timeData)
			},
			reset() {
				this.timeFlag = false
				this.timeData = []
				this.defaultTime = newDate(2)
				this.formLine.startTime = ''
				this.formLine.endTime = ''
				this.search()
			},
			scrolltolowerRight() {
				if (this.dataList.length < this.allTotal) {
					this.formLine.pageNum++
					this.fncgetWithdrawRecordList()
				} else {
					this.mFlag = true
				}
			},
			confirmTime(val) {
				console.log(val, val[0], val[val.length - 1])
				this.timeData = [val[0], val[val.length - 1]]
				this.defaultTime = [val[0], val[val.length - 1]]
				this.formLine.startTime = val[0]
				this.formLine.endTime = val[val.length - 1] + ' 23:59:59'
				this.timeFlag = true
				this.showTime = false
			},
			fulterClick() {
				this.tidyshow = true
			},
			tidyclose() {
				this.tidyshow = false
			},
			tidyopen() {},
			dataClick(type) {
				this.tidyshow = false
				if (type == 1) {
					this.calendarShow = true
				}
			},
			find() {
				this.formLine.pageNum = 1
				this.dataList = []
				this.tidyshow = false
				this.fncgetWithdrawRecordList()
			},
			reset() {
				this.formLine.keyTime = ''
				this.formLine.startTime = ''
				this.formLine.endTime = ''
				this.formLine.orderName = '全部'
				this.formLine.orderState = ''
				this.defaultDateMultiple = []
				this.find()
			},
			calendarconfirm(e) {
				this.defaultDateMultiple = e
				this.formLine.keyTime = e[0] + ' - ' + e[e.length - 1]
				this.formLine.startTime = e[0]
				this.formLine.endTime = e[e.length - 1] + ' 23:59:59'
				this.calendarclose()
			},
			calendarclose() {
				this.tidyshow = true
				this.calendarShow = false
			},
		}
	}
</script>

<style lang="scss" scoped>
	.user-container {
		display: flex;
		flex-direction: column;
		height: 93vh;
		background-color: #f7f7f7;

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

		.list {
			.scrlist {
				// max-height: calc(100vh - 36rpx);
				flex: 1;
				overflow-y: auto;
			}

			.cardbox {
				width: 100%;
				height: auto;
				background-color: #fff;
				padding-bottom: 30rpx;
				box-shadow: 10rpx 10rpx 20rpx rgba(0, 0, 0, 0.5);

				.cardtop {
					width: 100%;
					height: 10rpx;
					background-color: #e2a42b;
				}


				.infoboxa {
					color: #999;
					font-size: 32rpx;
					font-weight: 500;
					position: relative;

					.info-t {
						display: flex;
						justify-content: space-between;
						align-items: center;
						height: 60rpx;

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

				.list-bu {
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
			}


			.list-item {
				background-color: #fff;
				margin: 20rpx;
				padding: 20rpx;

				>view {
					display: flex;
					justify-content: space-between;
					align-items: center;
					padding: 10rpx 0;
				}
			}
		}

		.loadmore {
			padding-bottom: 40rpx;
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