<template>
	<view class="">
		<view class="" style="padding: 20rpx 30rpx;">
			<h3>待取货</h3>
		</view>
		<!-- 		<view class="backye">
			<view class="vtitle">
				客户信息
			</view>
			<u-button type="primary" text="问题单" style="width: 140rpx;margin: 0;"></u-button>
		</view> -->
		<view style="background-color: #e2a42b;margin-top: 20rpx;" v-for="(item,index) in 2" :key="index"
			:style="{display:index==0 && !info.deliveryMerchantName?'none':''}">
			<view class="backye">
				<view class="vtitle">
					{{ index == 0 ? '取货商户名称:'+info.deliveryMerchantName:'商户名称:'+info.specsMerchantName}}
				</view>
				<u-button type="primary" text="联系商家" style="width: 140rpx;margin: 0;"></u-button>
			</view>
			<view class="backye">
				<view class="vtitle">
					{{index == 0 ? '商家地址:'+info.deliveryMerchantAddress:'商家地址:'+info.specsMerchantAddress}}
				</view>
				<u-button type="primary" text="导航" style="width: 140rpx;margin: 0;"></u-button>
			</view>
		</view>
		<view class="" style="padding: 20rpx;">
			<view class="infobox">
				<view class="info-t" style="width: 100%;">
					订单编号:{{info.createTime}}
				</view>
				<view class="info-t" style="width: 100%;">
					口袋号:{{info.createTime}}
				</view>
				<view class="info-t" style="width: 100%;">
					位置:{{info.createTime}}
				</view>
			</view>
		</view>
		<view style="background-color: #e2a42b;margin-top: 20rpx;" v-for="(item,index) in 2" :key="index"
			:style="{display:index==0 && !info.deliveryMerchantName?'none':''}">
			<view class="backye">
				<view class="vtitle">
					{{ index == 0 ? '取货商户名称:'+info.deliveryMerchantName:'商户名称:'+info.specsMerchantName}}
				</view>
				<u-button type="primary" text="联系商家" style="width: 140rpx;margin: 0;"></u-button>
			</view>
			<view class="backye">
				<view class="vtitle">
					{{index == 0 ? '商家地址:'+info.deliveryMerchantAddress:'商家地址:'+info.specsMerchantAddress}}
				</view>
				<u-button type="primary" text="导航" style="width: 140rpx;margin: 0;"></u-button>
			</view>
		</view>
		<view class="" style="padding: 20rpx;">
			<view class="infobox">
				<view class="info-t" style="width: 100%;">
					取货时间:{{info.childOrderCode}}
				</view>
				<view class="info-t" style="width: 100%;">
					取货完成:{{info.childOrderCode}}
				</view>
				<view class="info-t" style="width: 100%;">
					到货时间:{{info.childOrderCode}}
				</view>
				<view class="info-t" style="width: 100%;">
					到货完成:{{info.childOrderCode}}
				</view>
				<view class="info-t" style="width: 100%;">
					配送人:{{info.childOrderCode}}
				</view>
				<view class="info-t" style="width: 100%;">
					取货费:{{info.childOrderCode}}
				</view>
				<view class="info-t" style="width: 100%;">
					物流费:{{info.childOrderCode}}
				</view>
				<view class="info-t" style="width: 100%;">
					配送贡献值:订单会员价金额{{info.childOrderCode}}配送时长
				</view>
			</view>
		</view>

		<view style="background-color: #e2a42b;margin-top: 20rpx;" v-for="(item,index) in 2" :key="index"
			:style="{display:index==0 && !info.deliveryMerchantName?'none':''}">
			<view class="backye">
				<view class="vtitle">
					{{ index == 0 ? '取货商户名称:'+info.deliveryMerchantName:'商户名称:'+info.specsMerchantName}}
				</view>
				<u-button type="primary" text="联系商家" style="width: 140rpx;margin: 0;"></u-button>
			</view>
			<view class="backye">
				<view class="vtitle">
					{{index == 0 ? '商家地址:'+info.deliveryMerchantAddress:'商家地址:'+info.specsMerchantAddress}}
				</view>
				<u-button type="primary" text="导航" style="width: 140rpx;margin: 0;"></u-button>
			</view>
		</view>
		<view class="" style="padding: 20rpx 30rpx;display: flex;">
			<h3>商品信息</h3>
			<h3 style="margin-left: 20rpx;">商品名称:{{'哈哈哈哈'}}</h3>
		</view>
		<view style="padding: 20rpx 30rpx">
			<view class="listB" v-for="(item,index) in info.commodityInfo" :key="index">
				<view class="list-itemb">
					<view class="itemb-img">
						<image
							src="https://img2.baidu.com/it/u=1552106092,2626691830&fm=253&fmt=auto&app=138&f=JPEG?w=583&h=500"
							mode=""></image>
					</view>
					<view class="itemb-title">
						<view class="titlew" style="width: 100%;">
							规格名称:{{item.specsName}}
						</view>
						<view class="titlew">
							规格数量单位:{{item.unitName}}
						</view>
						<view class="titlew">
							价格(VIP)特:{{item.bargainVipPrice}}
						</view>
					</view>
				</view>
				<view class="list-itemb-bu">
					<view class="itemb-title">
						<view class="titlew" style="width: 65%;">
							订单编号:{{item.childOrderCode}}
						</view>
						<view class="titlew">
							口袋号:{{item.childPocketNumber}}
						</view>
						<view class="titlew" style="width: 65%;">
							备注:{{item.specsRemark}}
						</view>
						<view class="titlew">
							数量:{{item.quantity}}
						</view>
						<view class="titlew" style="width: 100%;">
							理货时间:{{item.computeTime}}
						</view>
					</view>
					<view
						style="display: flex;align-items: center;justify-content: space-between;padding: 30rpx 40rpx;">
						<view class="">
							<u-checkbox-group placement="column" @change="checkboxChange">
								<u-checkbox :customStyle="{marginBottom: '8px'}">
								</u-checkbox>
							</u-checkbox-group>
						</view>
						<view class="bu-list">
							<view class="bu-l">
								理 货
							</view>
							<view class="bu-l">
								作 废
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		apShoppingorderDetail
	} from "@/api/system/userOrder"
	export default {
		data() {
			return {
				info: {}
			}
		},
		onLoad(op) {
			// this.fncapShoppingorderDetail(op)
		},
		methods: {
			fncapShoppingorderDetail(op) {
				apShoppingorderDetail({
					childOrderId: op.childOrderId,
					orderType: op.orderType,
				}).then(res => {
					if (res.code == 200) {
						this.info = res.data
					}
				})
			},
			checkboxChange() {}
		}
	}
</script>

<style lang="scss" scoped>
	.backye {
		padding: 10rpx 20rpx;
		display: flex;
		justify-content: space-between;
		align-items: center;
		background-color: #e2a42b;
		box-sizing: border-box;

		.vtitle {
			font-size: 28rpx;
			color: white;
		}
	}

	.infobox {
		margin-top: 10rpx;
		background-color: #e2a42b;
		padding: 10rpx 20rpx;
		box-sizing: border-box;
		border-radius: 20rpx;
		box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.7);
		display: flex;
		flex-flow: row wrap;

		.info-t {
			width: 40%;
			height: auto;
			min-height: 60rpx;
		}
	}

	.listB {
		background-color: #e4b835;
		margin-top: 20rpx;
		border-radius: 20rpx;
	}

	.list-itemb {
		display: flex;
		justify-content: space-between;
		align-items: center;
		width: 100%;
		min-height: 70rpx;
		height: auto;
		font-size: 26rpx;
		padding: 15rpx 45rpx;

		.itemb-img {
			image {
				width: 170rpx;
				height: 170rpx;
				border-radius: 20rpx;
				margin: 0 15rpx;
				margin-right: 80rpx;
			}
		}

		.itemb-title {
			width: 80%;
			display: flex;
			flex-flow: row wrap;
			justify-content: space-between;

			.titlew {
				margin-top: 10rpx;
				width: 210rpx;
			}
		}
	}

	.list-itemb-bu {
		.itemb-title {
			width: 100%;
			padding: 0 30rpx;
			display: flex;
			flex-flow: row wrap;
			justify-content: space-between;

			.titlew {
				margin-top: 10rpx;
				width: 210rpx;
			}
		}


		.bu-list {
			display: flex;

			.bu-l {
				// text-align: center;
				color: white;
				font-size: 26rpx;
				font-size: 500;
				padding: 15rpx 30rpx;
				background-color: #e52309;
				border-radius: 20rpx;
				margin-right: 20rpx;
			}
		}
	}
</style>