<template>
	<view class="container">
		<scroll-view class="scrlist" scroll-y="true" :show-scrollbar="false" scroll-with-animation
			@scrolltolower="scrolltolower">
			<view class="" style="padding: 10rpx 30rpx;" v-for="fans in fansList" :key="fans.orderId">
				<view class="cardbox">
					<view class="cardtop"></view>
					<view class="" style="padding:5rpx 25rpx">
						<view class="infoboxa">
							<view class="info-t">
								<view class="">
									CODE
								</view>
								<view class="">
									{{fans.discountGoldCode}}
								</view>
							</view>
							<view class="info-t">
								<view class="">
									密钥
								</view>
								<view class="">
									{{fans.discountGoldSecretKey}}
								</view>
							</view>
							<view class="info-t">
								<view class="">
									类型
								</view>
								<view class="">
									{{fans.personType==2?'客户':'用户'}}
								</view>
							</view>
							<view class="info-t">
								<view class="">
									领取人
								</view>
								<view class="">
									{{fans.acceptName}}
								</view>
							</view>
							<view class="info-t">
								<view class="">
									领取时间
								</view>
								<view class="">
									{{fans.receiveTime || ''}}
								</view>
							</view>
							<view class="info-t">
								<view class="">
									绑定人
								</view>
								<view class="">
									{{fans.bindName || ''}}
								</view>
							</view>
							<view class="info-t">
								<view class="">
									绑定时间
								</view>
								<view class="">
									{{fans.bindTime || ''}}
								</view>
							</view>
							<view class="">
								<view class="list-bu" v-if="fans.isDistribute!=1 && query.queryType!=2">
									<view class="list-t">
										<view @click="handlebuClick(fans)">{{fans.bindStatus==1?'使用详情':'查看兑换码'}}</view>
									</view>
								</view>
								<view class="list-bu" v-else>
									<view class="list-t">
										<view @click="handlebuClickA(fans)">流转记录</view>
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
		<u-popup :show="tidyshow" @close="tidyshow=false" @open="tidyshow=true" mode="center" :round="20">
			<view class="tidybox" @click="tidyshow=false">
				<view class="tidytop">
					<view class="">
						面额: {{DetailList.length ? DetailList[0].discountGoldFaceValue:discountGoldFaceValue}}
					</view>
					<view class="">
						剩余: {{DetailList.length ?DetailList[0].usedValue:discountGoldFaceValue}}
					</view>
				</view>
				<h3>使用详情</h3>
				<scroll-view class="scrlist" scroll-y="true" :show-scrollbar="false" scroll-with-animation>
					<view class="aaa" v-for="fans in DetailList" :key="fans.id">
						<view class="cardbox">
							<view class="cardtop"></view>
							<view class="" style="padding:5rpx 25rpx;background-color: #eaeaea;">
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
											{{fans.writeOffTime}}
										</view>
									</view>
									<view class="info-t" style="color: #ff7b00">
										<view class="">
											优惠金
										</view>
										<view class="">
											{{fans.discountGold}}
										</view>
									</view>
									<view class="info-t" style="color: #ff7b00">
										<view class="">
											佣金
										</view>
										<view class="">
											{{fans.commission }}
										</view>
									</view>
									<view class="info-t">
										<view class="">
											{{fans.feeState==1?'已生效':'未生效'}}
										</view>
									</view>
								</view>
							</view>
						</view>
					</view>
					<view class="ditail-empty" v-if="DetailList.length==0">
						暂无使用记录
					</view>
				</scroll-view>
			</view>
		</u-popup>
		<u-popup :show="tidyshowA" @close="tidyshowA=false" @open="tidyshowA=true" mode="center" :round="20">
			<view class="tidyboxA">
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
		<u-popup :show="tidyshowB" @close="tidyshowB=false" @open="tidyshowB=true" mode="center" :round="20">
			<view class="tidybox" @click="tidyshowB=false">
				<h3>流转详情</h3>
				<scroll-view class="scrlist" scroll-y="true" :show-scrollbar="false" scroll-with-animation>
					<view class="aaa" v-for="fans in DetailListA" :key="fans.id">
						<view class="cardbox">
							<view class="cardtop"></view>
							<view class="" style="padding:5rpx 25rpx;background-color: #eaeaea;">
								<view class="infoboxa">
									<view class="info-t">
										<view class="">
											发放人
										</view>
										<view class="">
											{{fans.sendName}}
										</view>
									</view>
									<view class="info-t">
										<view class="">
											发放人类型
										</view>
										<view class="">
											{{fans.sendPersonType==1?'用户':'客户'}}
										</view>
									</view>
									<view class="info-t">
										<view class="">
											领取人
										</view>
										<view class="">
											{{fans.acceptName}}
										</view>
									</view>
									<view class="info-t">
										<view class="">
											领取人类型
										</view>
										<view class="">
											{{fans.changePersonType==1?'用户':'客户'}}
										</view>
									</view>
									<view class="info-t">
										<view class="">
											领取时间
										</view>
										<view class="">
											{{fans.createTime }}
										</view>
									</view>
								</view>
							</view>
						</view>
					</view>
					<view class="ditail-empty" v-if="DetailListA.length==0">
						暂无使用记录
					</view>
				</scroll-view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		getMyDiscountGoldCardDetail,
		getMyDiscountGoldCardUseDetail,
		getDiscountGoldExchangeCode,
		getMyDiscountGoldCardPathDetail
	} from "@/api/system/userOrder"
	import UQRCode from '@uqrcode/js';
	export default {
		data() {
			return {
				query: {
					pageNum: 1,
					pageSize: 10,
					discountGoldCreateId: '',
					queryType: '',
				},
				fansList: [],
				mFlag: false,
				allTotal: 0,
				tidyshow: false,
				tidyshowA: false,
				tidyshowB: false,
				DetailList: [],
				DetailListA: [],
				discountGoldFaceValue: "",
				discountGoldFaceValue: "",
				exchangeTitle: ''
			}
		},
		onLoad(op) {
			this.discountGoldFaceValue = op.discountGoldFaceValue
			this.query.discountGoldCreateId = op.discountGoldCreateId
			this.query.queryType = op.queryType
			this.fncgetMyDiscountGoldCardDetail()
		},
		methods: {
			fncgetMyDiscountGoldCardDetail() {
				getMyDiscountGoldCardDetail(this.query).then(res => {
					if (res.code == 200) {
						this.fansList = this.fansList.concat(res.rows)
						this.alltotal = res.total
					}
				})
			},
			scrolltolower() {
				if (this.fansList.length < this.alltotal) {
					this.query.pageNum++
					this.fncgetMyDiscountGoldCardDetail()
				} else {
					this.mFlag = true
				}
			},
			handlebuClick(item) {
				let query = {

				}
				if (item.bindStatus == 1) {
					query.discountGoldDetailId = item.id
				} else {
					query.discountGoldCreateDetailId = item.id
				}
				if (item.bindStatus == 1) {
					getMyDiscountGoldCardUseDetail(query).then(res => {
						console.log('res', res);
						if (res.code == 200) {
							this.tidyshow = true
							this.DetailList = res.data
						}
					})
				} else {
					getDiscountGoldExchangeCode(query).then(res => {
						if (res.code == 200) {
							this.tidyshowA = true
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
			handlebuClickA(item) {
				let query = {
					discountGoldCreateDetailId: item.id,
					receiveTime: item.receiveTime
				}
				getMyDiscountGoldCardPathDetail(query).then(res => {
					if (res.code == 200) {
						this.tidyshowB = true
						this.DetailListA = res.rows
					}
				})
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

			.ditail-empty {
				padding-top: 60rpx;
				text-align: center;
				color: #ccc;
			}
		}

	}

	.tidyboxA {
		padding: 50rpx 40rpx;
		box-sizing: border-box;
		width: 80vw;
		// min-height: 200rpx;
		height: auto;

		.copytitle {
			padding: 28rpx 30rpx;
			background-color: #FA5151;
			border-radius: 20rpx;
			// height: 50rpx;
			color: white;
		}
	}

	.tidybox {
		padding: 50rpx 40rpx;
		box-sizing: border-box;
		width: 90vw;
		height: 90vh;

		.tidytop {
			display: flex;
			justify-content: space-between;
			margin-bottom: 40rpx;


		}

		.ditail-all {
			height: 100%;
			overflow-y: auto;

			.ditail-box {
				margin: 30rpx;
				padding: 20rpx;
				border-radius: 40rpx;
				box-shadow:
					2px 2px 5px rgba(0, 0, 0, 0.3),
					-2px -2px 5px rgba(255, 255, 255, 0.3);
			}

			.ditail-empty {
				padding-top: 60rpx;
				text-align: center;
				color: #ccc;
			}

			.detailtitle {
				word-break: break-all;
				margin: 20rpx 0;
			}

			.deflex {
				display: flex;
				justify-content: space-between;
			}
		}
	}

	::v-deep .u-popup {
		flex: 0;
	}
</style>