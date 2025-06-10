<template>
	<view class="">
		<view class="" style="padding: 20rpx 30rpx;">
			<h2>订单状态</h2>
		</view>
		<view class="" style="padding: 20rpx 30rpx;">
			<view class="cardbox">
				<view class="cardtop"></view>
				<view class="" style="padding:5rpx 25rpx">
					<view style="margin-top: 20rpx;">
						<view class="cardcontent" style="margin-bottom: 20rpx;">
							<view class="vtitle" style="width: 490rpx;">
								客户信息
							</view>
							<view class="contact">
								问题单子
							</view>
						</view>
						<view class="dottedline"></view>
					</view>
					<view class="infoboxa">
						<view class="info-t">
							<view class="">
								客户姓名
							</view>
							<view class="">
								{{info.customerName}}
							</view>
						</view>
						<view class="info-t">
							<view class="">
								联系客户
							</view>
							<view class="">
								{{info.customerPhone}}
							</view>
						</view>
						<view class="info-t">
							<view class="">
								下单时间
							</view>
							<view class="">
								{{info.createTime}}
							</view>
						</view>
						<view class="info-t">
							<view class="">
								订单编号
							</view>
							<view class="">
								{{info.billCode}}
							</view>
						</view>
						<view class="info-t">
							<view class="">
								口袋号
							</view>
							<view class="">
								{{info.pocketNumber}}
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="" style="padding: 20rpx 30rpx;">
			<view class="cardbox">
				<view class="cardtop"></view>
				<view class="" style="padding:5rpx 25rpx">
					<view style="margin-top: 20rpx;" v-for="(item,index) in 2" :key="index"
						:style="{display:index==0 && !info.deliveryMerchantName?'none':''}">
						<view class="cardcontent">
							<view class="vtitle">
								<!--index == 0 取货 -->
								{{ index == 0 ? ''+info.deliveryMerchantName:''+info.specsMerchantName}}
							</view>
							<view class="contact">
								联系商家
							</view>
							<view class="navig">
								导航
							</view>
							<!-- 		<u-button type="primary" text="联系商家" style="width: 140rpx;margin: 0;"></u-button>
						<u-button type="primary" text="导航" style="width: 140rpx;margin: 0;"></u-button> -->
						</view>
						<view class="vtitleaddress">
							{{index == 0 ? '商家地址:'+info.deliveryMerchantAddress:'商家地址:'+info.specsMerchantAddress}}
						</view>
						<view class="dottedline"></view>
					</view>
					<view class="infoboxa">
						<view class="info-t">
							<view class="">
								订单编号
							</view>
							<view class="">
								{{info.childOrderCode}}
							</view>
						</view>
						<view class="info-t">
							<view class="">
								口袋号
							</view>
							<view class="">
								{{info.childPocketNumber}}
							</view>
						</view>
						<view class="info-t">
							<view class="">
								位置
							</view>
							<view class="">
								{{info.optPosition}}
							</view>
						</view>
						<view class="info-t">
							<view class="">
								发货时间
							</view>
							<view class="">
								{{info.deliveryTime}}
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="" style="padding: 20rpx 30rpx;display: flex;">
			<h3>商品信息</h3>
			<h3 style="margin-left: 20rpx;">商品名称:{{info.commodityName}}</h3>
		</view>
		<view class="" style="padding: 20rpx 30rpx;">
			<view class="cardbox" style="margin: 20rpx 0;" v-for="(item,index) in info.commodityInfo" :key="index">
				<view class="cardtop"></view>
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
						<view class="titlew" style="width: 100%;">
							规格数量单位:{{item.unitName}}
						</view>
						<view class="titlew" style="width: 100%;">
							价格(VIP)特:{{item.bargainVipPrice}}
						</view>
					</view>
				</view>
				<view style="padding:5rpx 25rpx">
					<view class="dottedline"></view>
					<view class="infoboxa">
						<view class="info-t">
							<view class="">
								订单编号
							</view>
							<view class="">
								{{item.childOrderCode}}
							</view>
						</view>
						<view class="info-t">
							<view class="">
								口袋号
							</view>
							<view class="">
								{{item.childPocketNumber}}
							</view>
						</view>
						<view class="info-t">
							<view class="">
								数量
							</view>
							<view class="">
								{{item.quantity}}
							</view>
						</view>
						<view class="info-t">
							<view class="">
								理货时间
							</view>
							<view class="">
								{{item.computeTime}}
							</view>
						</view>
						<view class="info-t" v-if="item.tidyUpStatus==2">
							<view class="">
								实际理货时间
							</view>
							<view class="">
								{{item.realComputeTime}}
							</view>
						</view>
						<view class="info-t" v-if="item.tidyUpStatus==2">
							<view class="">
								实际理货人
							</view>
							<view class="">
								{{item.realComputeOpt}}
							</view>
						</view>
						<view class="info-t" v-if="item.cancelOrderTime">
							<view class="">
								作废人
							</view>
							<view class="">
								{{item.quantity}}
							</view>
						</view>
						<view class="info-t" v-if="item.cancelOrderTime">
							<view class="">
								作废时间
							</view>
							<view class="">
								{{item.quantity}}
							</view>
						</view>
						<view class="info-t">
							<view class="">
								备注
							</view>

						</view>
						<view class="info-t" v-for="remk in item.specsRemarkList">
							<view class="">
								{{remk}}
							</view>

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
							@click.stop="cargoClick(item,1)">
							理 货
						</view>
						<view class="bu-l" @click.stop="!item.cancelOrderTime && cargoClick(item,2)">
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
				console.log('item',item);
				this.tidyshowB = true
				this.apitype = apitype
				this.itemQuery = item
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
			tidycloseB(){
				this.tidyshowB=false
			},
			tidyopenB(){}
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
			border: aliceblue 1px solid;
			line-height: 60rpx;
			padding-left: 20rpx;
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
				margin-right: 20rpx;
			}
		}

		.itemb-title {
			width: 80%;
			display: flex;
			flex-flow: row wrap;
			justify-content: space-between;

			.titlew {
				// margin-top: 10rpx;
				width: 210rpx;
				min-height: 50rpx;
				// border: aliceblue 1px solid;
				line-height: 50rpx;
				padding-left: 20rpx;
				font-size: 30rpx;
				font-weight: bold;
			}
		}
	}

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

		.cardcontent {
			display: flex;
			align-items: center;

			.vtitle {
				font-size: 32rpx;
				font-weight: bold;
				width: 330rpx;
				white-space: nowrap;
				overflow: hidden;
				text-overflow: ellipsis;
			}

			.contact {
				color: white;
				text-align: center;
				height: 60rpx;
				line-height: 60rpx;
				width: 150rpx;
				background: linear-gradient(45deg, #ff9500, #ffd700);
				border-radius: 30rpx;
			}

			.navig {
				margin-left: 20rpx;
				color: #383838;
				text-align: center;
				height: 60rpx;
				line-height: 60rpx;
				width: 150rpx;
				background: #F5F5F5;
				border-radius: 30rpx;
			}
		}

		.infoboxa {
			color: #999;
			font-size: 26rpx;
			font-weight: 500;

			.info-t {
				display: flex;
				justify-content: space-between;
				align-items: center;
				height: 80rpx;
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

	.list-itemb-bu {
		.itemb-title {
			width: 100%;
			padding: 0 30rpx;
			display: flex;
			flex-flow: row wrap;
			justify-content: space-between;

			.titlew {
				// margin-top: 10rpx;
				width: 50%;
				min-height: 50rpx;
				border: aliceblue 1px solid;
				line-height: 50rpx;
				padding-left: 20rpx;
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