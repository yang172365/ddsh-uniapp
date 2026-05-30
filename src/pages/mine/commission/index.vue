<template>
	<view class="container">
		<view class="" style="padding: 20rpx 30rpx;">
			<view class="fansinfo">
				<view class="fanscontent">
					<view class="">
						订单总数量：{{user.num}}单
					</view>
					<view class="">
						累计总收益：{{user.income}}
					</view>
				</view>
				<view class="fanscontent">
					<view class="">
						可提现金额：{{user.canWithdrawAllIncome}}
					</view>
				</view>
				<view class="fanscontent">
					<view class="">
						已提现金额：{{user.finishAllIncome}}
					</view>
					<view class="" style="display: flex;" @click="changeDetail">
						佣金提现记录<u-icon name="arrow-right-double" color="#000" size="20"></u-icon>
					</view>
				</view>
				<view class="hea-top">
					<view class="withdrawal" @click="drawalClick(1)">
						{{ drawalFlag && txtype == 1 ? '取消提现' : '提现' }}
					</view>
		<!-- 			<view class="withdrawal" @click="drawalClick(2)">
						{{ drawalFlag && txtype == 2 ? '取消转余额' : '转余额' }}
					</view> -->
				</view>
			</view>
		</view>
		<view class="top-bu">
			<u-button type="warning" text="筛选" style="width: 30%;margin:10rpx 0;" @click="fulterClick"
				color='#ff7f00'></u-button>
		</view>
		<view class="" style="padding: 20rpx 30rpx;">
			<view class="fansinfo">
				<view class="fanscontent">
					<view class="">
						订单数量：{{user.orderCount}}单
					</view>
					<view class="">
						订单金额：{{user.allIncome}}
					</view>
				</view>
			</view>
		</view>
		<scroll-view class="scrlist" scroll-y="true" :show-scrollbar="false" scroll-with-animation
			@scrolltolower="scrolltolower">
			<view class="" style="padding: 10rpx 30rpx;" v-for="(fans,index) in fansList" :key="index">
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
							<view class="info-t" style="color: red">
								<view class="">
									结算状态
								</view>
								<view class="">
									{{fans.settlementState==1?'待生效':fans.settlementState==2?'待结算':fans.settlementState==3?'已结算':''}}
								</view>
							</view>
							<view class="info-t">
								<view class="">
									提现状态
								</view>
								<view class="">
									{{fans.withdrawState==1?'可提现':fans.withdrawState==2?'提现待审批':fans.withdrawState==3?'已完成':fans.withdrawState==0?'待生效':''}}
								</view>
							</view>
							<view class="info-t">
								<view class="">
									佣金类型
								</view>
								<view class="">
									{{fans.commissionType==1?'优惠金':fans.commissionType==2?'粉丝':''}}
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
						<view class="bu-list" v-if="drawalFlag">
							<u-checkbox-group v-model="fans.checkboxValue" placement="column" @change="checkboxChange">
								<u-checkbox activeColor="#e52309" :customStyle="{marginBottom: '8px'}">
								</u-checkbox>
							</u-checkbox-group>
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
						<u-form-item label="结算状态:" borderBottom @click="!drawalFlag && dataClick(2)">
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
		<view style="height: 140rpx;" v-if="drawalFlag && fansList.length">
		</view>
		<view class="listButton" v-if="drawalFlag && fansList.length">
			<view class="bu-l" @click="alldrawal">
				全部提现
			</view>
			<view class="" style="display: flex;align-items: center;">
				<span style="color: #ff7b00;margin-right: 10rpx;">￥{{batchmoney}}</span>
				<view class="bu-l" @click="batchdrawal">
					批量提现
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		getCommissionList,
		withdrawalOperation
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
					orderName: '全部',
					orderState: '',
				},
				alltotal: 0,
				allIncome: 0,
				mFlag: false,
				fansList: [],
				user: {
					num: 0,
					income: 0,
					canWithdrawAllIncome: 0,
					finishAllIncome: 0,
					allIncome: 0,
					orderCount: 0,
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
						label: '全部',
						value: ''
					}, {
						label: '待生效',
						value: 1
					}, {
						label: '待结算',
						value: 2
					}, {
						label: '已结算',
						value: 3
					}]
				],
				txtype: 1,
				batchList: [],
				drawalFlag: false,
				batchmoney: 0,
				apinum: 0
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
						this.apinum++
						this.fansList = this.fansList.concat(res.rows)
						this.alltotal = res.total
						if (this.apinum == 1) {
							this.user.num = this.alltotal
							this.user.income = res.rows && res.rows.length ? res.rows[0].allIncome : 0
							this.user.canWithdrawAllIncome = res.rows && res.rows.length ? res.rows[0]
								.canWithdrawAllIncome : 0
							this.user.finishAllIncome = res.rows && res.rows.length ? res.rows[0].finishAllIncome :
								0
						}
						this.user.orderCount = res.total
						this.user.allIncome = res.rows && res.rows.length ? res.rows[0].allIncome : 0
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
				this.form.orderName = '全部'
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
			},
			drawalClick(type) {
				if (this.txtype == type) {
					this.drawalFlag = !this.drawalFlag
				} else {
					this.drawalFlag = true
				}
				this.txtype = type
				this.batchmoney = 0
				this.batchList = []
				if (this.form.withdrawState) this.form.withdrawState = ''
				if (this.drawalFlag) {
					this.form.orderName = '待结算'
					if (type == 1) this.form.withdrawState = 1
					this.form.orderState = 2
					this.find()
				} else {
					this.form.orderName = '全部'
					this.form.orderState = ''
					this.find()
				}
			},
			checkboxChange(e) {
				this.$nextTick(() => {
					this.batchList = []
					this.batchmoney = 0
					this.fansList.forEach(item => {
						if (item.checkboxValue && item.checkboxValue.length) {
							this.batchList.push(item)
						}
					})
					console.log(this.batchList);
					this.batchList.forEach(item => {
						this.batchmoney += item.income * 1
					})
				})
			},
			alldrawal() {
				uni.showModal({
					title: '提现',
					content: `是否提现${this.user.allIncome}元到${this.txtype==1?'微信':'余额'}?`,
					confirmText: '确认',
					success: (res) => {
						if (res.confirm) {
							let query = {
								orderState: 2,
								startTime: this.form.startTime,
								endTime: this.form.endTime,
								operateType: this.txtype,
								allIncome: this.user.allIncome,
								isAllWithdrawal: 1,
								withdrawState: 1
							}
							withdrawalOperation(query).then(res => {
								if (res.code == 200) {
									this.drawalFlag = false
									uni.showToast({
										title: '提现成功',
										icon: 'none'
									})
									this.form.orderName  = '全部'
									this.form.orderState = ''
									if (this.form.withdrawState) this.form.withdrawState = ''
									this.find()
								}
							})
							// this.openPhoneSystemSettings();
						}
					}
				});
			},
			batchdrawal() {
				uni.showModal({
					title: '提现',
					content: `是否提现${this.batchmoney}元到${this.txtype==1?'微信':'余额'}?`,
					confirmText: '确认',
					success: (res) => {
						if (res.confirm) {
							let data = []
							this.batchList.forEach(item => {
								data.push({
									id: item.id,
									commissionType: item.commissionType
								})
							})
							let query = {
								orderState: 2,
								startTime: this.form.startTime,
								endTime: this.form.endTime,
								operateType: this.txtype,
								allIncome: this.batchmoney,
								data,
								isAllWithdrawal: 0,
			
							}
							console.log(query, 'query');
							withdrawalOperation(query).then(res => {
								if (res.code == 200) {
									this.drawalFlag = false
									uni.showToast({
										title: '提现成功',
										icon: 'none'
									})
									this.form.orderName  = '全部'
									this.form.orderState = ''
									if (this.form.withdrawState) this.form.withdrawState = ''
									this.find()
								}
							})
							// this.openPhoneSystemSettings();
						}
					}
				});
			},
			changeDetail(){
				uni.navigateTo({
					url: '/pages/mine/commission/commissionDetail'
				})
			}
		}
	}
</script>


<style lang="scss" scoped>
	.container {
		// display: flex;
		// flex-direction: column;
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

		.hea-top {
			padding-top: 20rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;

			.withdrawal {
				background: #ff7f00;
				padding: 20rpx 25rpx;
				color: white;
				border-radius: 20rpx;
			}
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
		height: calc(100vh - 38rpx);
		// flex: 1;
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

	.listButton {
		position: fixed;
		bottom: 0;
		left: 0;
		width: 100vw;
		height: 120rpx;
		background-color: #fff;
		padding: 0 60rpx;
		box-sizing: border-box;
		display: flex;
		justify-content: space-between;
		align-items: center;

		.bu-l {
			color: white;
			font-size: 26rpx;
			font-size: 500;
			background-color: #e52309;
			border-radius: 30rpx;
			margin-right: 20rpx;
			text-align: center;
			height: 80rpx;
			width: 150rpx;
			line-height: 80rpx;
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