<template>
	<view class="">
		<view class="" style="padding: 20rpx 30rpx;">
			<view class="fansinfo">
				<view class="fansAvatar">
					<image :src="info.fansAvatar" mode=""></image>
				</view>
				<view class="fanscontent">
					<view class="contfirst">
						<view class="">
							{{info.fansName}}
						</view>
						<view class="">
							订单数量:{{info.fansOrderCount}}
						</view>
					</view>
					<view class="contthird">
						累计收益:{{info.income}}
					</view>
					<view class="contsecond">
						绑定时间:{{info.fansCreateTime}}
					</view>

				</view>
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
									订单号
								</view>
								<view class="">
									{{fans.orderId}}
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
									收益
								</view>
								<view class="">
									{{fans.income}}
								</view>
							</view>
							<view class="info-t">
								<view class="">
									订单状态
								</view>
								<view class="">
									{{fans.orderState==2?'有效':fans.orderState}}
								</view>
							</view>

						</view>
					</view>
				</view>
			</view>

			<!-- 	<view class="fansbox" v-for="fans in fansList" :key="fans.fansId" @click="fansClick(fans)">
				<view class="fanslist">
					<view class="fansline">
						<view class="">
							订单号
						</view>
						<view class="">
							{{fans.orderId}}
						</view>
					</view>
					<view class="fansline">
						<view class="">
							下单时间
						</view>
						<view class="">
							{{fans.orderId}}
						</view>
					</view>
					<view class="fansline">
						<view class="">
							核销时间
						</view>
						<view class="">
							{{fans.orderId}}
						</view>
					</view>
					<view class="fansline">
						<view class="">
							收益
						</view>
						<view class="">
							{{fans.orderId}}
						</view>
					</view>
					<view class="fansline">
						<view class="">
							订单状态
						</view>
						<view class="">
							{{fans.orderId}}
						</view>
					</view>

				</view>
			</view>
			 -->
			<view class="moret" v-if="mFlag">
				暂无更多
			</view>
		</scroll-view>
	</view>
</template>

<script>
	import {
		getFansOrderList
	} from "@/api/system/userOrder"
	export default {
		data() {
			return {
				form: {
					pageNum: 1,
					pageSize: 10
				},
				alltotal: 0,
				mFlag: false,
				fansList: [],
				info: {

				}
			}
		},
		onLoad(query) {
			console.log('oopopp', query);
			if (query.dataJson) {
				this.info = JSON.parse(decodeURIComponent(query.dataJson))
				this.form.customerId = this.info.fansId
				this.fansList = []
				this.fncgetFansOrderList()
			}

		},
		methods: {
			fncgetFansOrderList() {
				getFansOrderList(this.form).then(res => {
					if (res.code == 200) {
						this.fansList = this.fansList.concat(res.rows)
						this.alltotal = res.total
					}
				})
			},
			scrolltolower() {
				if (this.fansList.length < this.alltotal) {
					this.form.pageNum++
					this.fncgetFansOrderList()
				} else {
					this.mFlag = true
				}
			},

		}
	}
</script>


<style lang="scss" scoped>
	.fansinfo {
		box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
		width: 100%;
		background-color: white;
		border-radius: 30rpx;
		display: flex;
		align-items: center;
		padding: 40rpx 30rpx;

		.fansAvatar {
			border: 1px solid #999;
			border-radius: 50%;
			width: 140rpx;
			height: 140rpx;

			image {
				width: 100%;
				height: 100%;
			}
		}

		.fanscontent {
			width: 75%;
			margin-left: 20rpx;
			display: flex;
			justify-content: space-between;
			flex-direction: column;

			.contfirst {
				display: flex;
				align-items: center;
				justify-content: space-between;
				font-size: 32rpx;
				font-weight: 600;

			}

			.contsecond {
				font-size: 28rpx;
				color: #ccc;
			}

			.contthird {
				color: #ff7f00;
				font-size: 30rpx;
			}
		}

	}

	.scrlist {
		height: calc(100vh - 380rpx);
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
				font-size: 26rpx;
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
</style>