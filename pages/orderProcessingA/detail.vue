<template>
	<view class="">
		<view class="" style="padding: 20rpx 30rpx;">
			<h3>订单状态</h3>
		</view>
		<view class="backye">
			<view class="vtitle">
				客户信息
			</view>
			<u-button type="primary" text="问题单" style="width: 140rpx;margin: 0;"></u-button>
		</view>
		<view class="" style="padding: 20rpx;">
			<view class="infobox">
				<view class="info-t">
					客户姓名:{{info.customerName}}
				</view>
				<view class="info-t">
					联系客户:{{info.customerPhone}}
				</view>
				<view class="info-t" style="width: 100%;">
					下单时间:{{info.createTime}}
				</view>
				<view class="info-t" style="width: 100%;">
					订单编号:{{info.billCode}}
				</view>
				<view class="info-t">
					口袋号:{{info.pocketNumber}}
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
					订单编号:{{info.childOrderCode}}
				</view>
				<view class="info-t">
					口袋号:{{info.childPocketNumber}}
				</view>
				<view class="info-t">
					位置:{{info.optPosition}}
				</view>
				<view class="info-t" style="width: 100%;">
					发货时间:{{info.deliveryTime}}
				</view>
				<!-- 			<view class="info-t" style="width: 100%;">
					理单完成:{{info.childOrderCode}}
				</view>
				<view class="info-t" style="width: 100%;">
					理单人:{{info.childOrderCode}}
				</view>
				<view class="info-t" style="width: 100%;">
					发货完成:{{info.realDeliveryTime}}
				</view>
				<view class="info-t" style="width: 100%;">
					发货人:{{info.deliveryOpt}}
				</view> -->

			</view>
		</view>
		<view class="" style="padding: 20rpx 30rpx;display: flex;">
			<h3>商品信息</h3>
			<h3 style="margin-left: 20rpx;">商品名称:{{info.commodityName}}</h3>
		</view>
		<view style="padding: 20rpx 30rpx;box-sizing: border-box;">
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
						<view class="titlew" style="width: 100%;">
							订单编号:{{item.childOrderCode}}
						</view>
						<view class="titlew">
							口袋号:{{item.childPocketNumber}}
						</view>

						<view class="titlew">
							数量:{{item.quantity}}
						</view>
						<view class="titlew" style="width: 100%;">
							理货时间:{{item.computeTime}}
						</view>
						<view class="titlew" style="width: 100%;" v-if="item.tidyUpStatus==2">
							实际理货时间:{{item.realComputeTime}}
						</view>
						<view class="titlew" style="width: 100%;" v-if="item.tidyUpStatus==2">
							实际理货人:{{item.realComputeOpt}}
						</view>
						<view class="titlew" style="width: 100%;" v-if="item.cancelOrderTime">
							作废人:{{item.cancelByName}}
						</view>
						<view class="titlew" style="width: 100%;" v-if="item.cancelOrderTime">
							作废时间:{{item.cancelOrderTime}}
						</view>
						<view class="titlew" style="width: 100%;">
							备注:
						</view>
						<view class="titlew" style="width: 100%;" v-for="remk in item.specsRemarkList">
							{{remk}}
						</view>
					</view>
					<view
						style="display: flex;align-items: center;justify-content: space-between;padding: 30rpx 40rpx;">
						<view class="">
							<u-checkbox-group v-model="item.checkboxValue" placement="column" @change="checkboxChange">
								<u-checkbox :customStyle="{marginBottom: '8px'}">
								</u-checkbox>
							</u-checkbox-group>
						</view>
						<view class="bu-list">
							<view class="bu-l" v-if="item.tidyUpStatus==1 && !item.cancelOrderTime"
								@click.stop="cargoClick(itemb,1)">
								理 货
							</view>
							<view class="bu-l" @click.stop="!itemb.cancelOrderTime && cargoClick(itemb,2)">
								{{item.cancelOrderTime?'已作废': '作 废'}}
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="listButton">
			<view class="bu-l">
				批量理货
			</view>
			<view class="bu-l">
				批量发货
			</view>
		</view>
		<u-popup :show="tidyshowB" @close="tidycloseB" @open="tidyopenB" mode="center" :round="20">
			<view class="tidyboxB">
				<h4 style="margin-bottom: 10rpx;">
					{{ apitype==1? '理货：商品规格位置输入(可以为空)':apitype==2?'作废:作废原因(可以为空)':'发货:发货位置输入(可以为空)'}}
				</h4>
				<u--textarea style="margin-bottom: 30rpx;" v-model="optPosition"
					:placeholder="apitype==1?'请输入放置位置':apitype==2?'请输入作废理由':'请输入放置位置'"></u--textarea>
				<view class="subtitle" @click="subClick">
					提交
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		apShoppingorderDetail,
		compute,
		delivery,
		cance,
	} from "@/api/system/userOrder"
	export default {
		data() {
			return {
				info: {},
				itemQuery: {},
				optPosition: '',
				apitype: '',
				tidyshowB: false,
				op: {}
			}
		},
		onLoad(op) {
			this.op = op
			this.fncapShoppingorderDetail(op)
		},
		methods: {
			fncapShoppingorderDetail(op) {
				apShoppingorderDetail({
					childOrderId: op.childOrderId,
					orderType: op.orderType,
				}).then(res => {
					if (res.code == 200) {
						res.data.commodityName = res.data.commodityInfo?.length ? res.data.commodityInfo[0]
							.commodityName : ''
						this.info = res.data
					}
				})
			},
			checkboxChange() {
				console.log(this.info.commodityInfo);
			},
			cargoClick(item, apitype) {
				this.apitype = apitype
				this.itemQuery = item
				this.tidyshowB = true
			},
			subClick() {
				let query = {
					childOrderId: this.itemQuery.childOrderId,
					childOrderGoodsId: this.itemQuery.childOrderGoodsId,
					specsId: this.itemQuery.specsId,
					optPosition: this.optPosition,
				}
				let queryList = []
				queryList.push(query)
				let api = this.apitype == 1 ? compute : this.apitype == 2 ? cance : delivery
				api(queryList).then(res => {
					if (res.code == 200) {
						uni.showToast({
							title: '提交成功',
							icon: "none"
						})
						this.tidyshowB = false
						this.fncapShoppingorderDetail(this.op)
					}
				})
			},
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
			width: 50%;
			height: auto;
			min-height: 60rpx;
		}
	}

	.listB {
		background-color: #e4b835;
		margin-top: 20rpx;
		border-radius: 20rpx;
	}

	.listButton {

		width: 100vw;
		height: 120rpx;
		background-color: #fff;
		padding: 0 60rpx;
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

	.tidyboxB {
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