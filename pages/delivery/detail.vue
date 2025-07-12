<template>
	<view class="">
		<view class="" style="padding: 10rpx 30rpx;margin-top: 20rpx;">
			<view class="cardbox">
				<view class="cardtop"></view>
				<view class="" style="padding:5rpx 25rpx">
					<view class="infoboxa">
						<view class="info-ttop">
							<view class="info-t" style="color: #000;font-size: 32rpx;font-weight: 600;">
								<view class="">
									{{info.pickupStatus|fliterOrderState}}
								</view>
								<view class="">
								</view>
							</view>
							<view class="bu-l" v-if="type!=2 && checkPermi(['ddpsqhcz','ddpsdhcz']) "
								@click.stop="pickupClick">
								{{this.type==3 ||this.type==1?'取 货':'到 货'}}
							</view>
						</view>
						<view class="info-t">
							<view class="">
								订单号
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
					</view>
					<view class="infoboxa">
						<view class="info-t">
							<view class="">
								取货时间
							</view>
							<view class="">
								{{info.pickTime}}
							</view>
						</view>
						<view class="info-t" v-if="info.realPickTime">
							<view class="">
								实际取货时间
							</view>
							<view class="">
								{{info.realPickTime}}
							</view>
						</view>
						<view class="info-t">
							<view class="">
								到货时间
							</view>
							<view class="">
								{{info.arriveTime}}
							</view>
						</view>
						<view class="info-t" v-if="info.realArriveTime">
							<view class="">
								实际到货时间
							</view>
							<view class="">
								{{info.realArriveTime}}
							</view>
						</view>
						<view class="info-t">
							<view class="">
								配送人
							</view>
							<view class="">
								{{info.deliveryPeopleName}}
							</view>
						</view>
						<view class="info-t">
							<view class="">
								物流费
							</view>
							<view class="">
								{{info.lineFee}}元
							</view>
						</view>
						<view class="info-t">
							<view class="">
								配送贡献值
							</view>
							<view class="">
								{{info.contributionValue}}
							</view>
						</view>
						<view class="info-ttop" style="margin-top: 20rpx;">
							<view class="bu-l" @click.stop="pickClick">
								取货商户
							</view>
							<view class="bu-l" @click.stop="arrivedClick">
								到货商户
							</view>
						</view>
					</view>

				</view>
			</view>
		</view>
		<view class="" style="padding: 10rpx 30rpx;" v-if="pickFlag">
			<view class="cardbox">
				<view class="cardtop"></view>
				<view class="" style="padding:5rpx 25rpx">
					<view style="">
						<view class="cardcontent" style="margin-bottom: 20rpx;">
							<view class="vtitle">
								{{info.merchantName}}
							</view>
							<view class="itedisicon"
								@click="handlenavigation(info.merchantLat,info.merchantLng,info.merchantName,info.merchantAddress)">
								<image src="/static/images/naviga.png" mode=""></image>
							</view>
							<view class="itedisicon" @click="handlePhone(info.merchantPhone)">
								<image src="/static/images/contact.png" mode=""></image>
							</view>
							<!-- 			<view class="contact">
								联系商家
							</view>
							<view class="navig">
								导航
							</view> -->
						</view>
						<view class="vtitleaddress">
							{{info.merchantAddress}}
						</view>
					</view>

				</view>
			</view>
		</view>
		<view class="" style="padding: 10rpx 30rpx;" v-if="arrivedFlag">
			<view class="cardbox">
				<view class="cardtop"></view>
				<view class="" style="padding:5rpx 25rpx">
					<view style="">
						<view class="cardcontent">
							<view class="vtitle">
								{{ info.endMerchantName}}
							</view>
							<view class="itedisicon"
								@click="handlenavigation(info.endMerchantLat,info.endMerchantLng,info.endMerchantName,info.endMerchantAddress)">
								<image src="/static/images/naviga.png" mode=""></image>
							</view>
							<view class="itedisicon" @click="handlePhone(info.endMerchantPhone)">
								<image src="/static/images/contact.png" mode=""></image>
							</view>
							<!-- 		<view class="contact" @click="handlePhone">
								联系商家
							</view>
							<view class="navig" @click="handlenavigation">
								导航
							</view> -->
						</view>
						<view class="vtitleaddress">
							{{info.endMerchantAddress}}
						</view>
						<!-- <view class="dottedline"></view> -->
					</view>
				</view>
			</view>
		</view>
		<view class="" style="padding: 10rpx 30rpx;">
			<view class="cardbox" style="">
				<view class="cardtop"></view>
				<view style="padding:5rpx 25rpx">
					<view style="">
						<view class="cardcontent" style="margin-bottom: 20rpx;">
							<view class="vtitle">
								{{info.specsMerchantName}}
							</view>
							<view class="itedisicon"
								@click="handlenavigation(info.specsMerchantLat,info.specsMerchantLng,info.specsMerchantName,info.specsMerchantAddress)">
								<image src="/static/images/naviga.png" mode=""></image>
							</view>
							<view class="itedisicon" @click="handlePhone(info.specsMerchantPhone)">
								<image src="/static/images/contact.png" mode=""></image>
							</view>
							<!-- 	<view class="contact">
								联系商家
							</view>
							<view class="navig">
								导航
							</view> -->
						</view>
						<view class="vtitleaddress">
							{{info.specsMerchantAddress}}
						</view>
						<view class="dottedline"></view>
					</view>
					<view class="" v-for="pro in 2">
						<view style="padding:5rpx 25rpx"
							v-if="pro==1? Object.keys(product).length:Object.keys(semiproduct).length">
							<view style="">
								<view class="cardcontent" style="margin-bottom: 20rpx;">
									<h3 style="margin-left: 20rpx;">{{pro==1?'商品信息':'半成品信息'}}</h3>
								</view>
								<view class="dottedline"></view>
							</view>
							<view class="" v-for="(group, commodityId) in pro==1?product:semiproduct"
								:key="commodityId">
								<view class="" style="display: flex;padding: 0 20rpx;"
									:style="{'justify-content':pro==2?'space-between':''}">
									<view class="" style="display: flex;align-items: baseline;">
										<h3 style="margin-left: 30rpx;margin:20rpx 0;" v-if="pro==2">
											{{group[0].foodName}}
										</h3>
										<text v-if="pro==2"
											style="font-size: 22rpx;color: #ccc;margin-left: 10rpx;">菜品</text>
									</view>
									<view class="" style="display: flex;align-items: baseline;">
										<h3 style="margin-left: 30rpx;margin:20rpx 0;">{{group[0].commodityName}}</h3>
										<text v-if="pro==2"
											style="font-size: 22rpx;color: #ccc;margin-left: 10rpx;">半成品</text>
									</view>
								</view>
								<view class="" v-for="(item, index) in group" :key="index">
									<view class="commoditybox">
										<view class="">
											<u-checkbox-group v-model="item.checkboxValue" placement="column"
												@change="checkboxChange">
												<u-checkbox activeColor="#e52309" :customStyle="{marginBottom: '8px'}">
												</u-checkbox>
											</u-checkbox-group>
										</view>
										<view class="itemb-img">
											<image :src="item.listImg[0]" mode=""></image>
										</view>
										<view class="itemb-info">
											<view class="linetop">
												<view class="info-top" v-if="item.bargainCanBuyQuantity<item.quantity">
													<view class="topsecond">
														会员价: {{item.vipPrice}} 元 /{{item.specsNum}}{{item.unitName}}
													</view>
												</view>
												<view class="info-top" v-if="item.bargainVipPrice">
													<view class="topsecond" style="color: #000;">
														特价会员价: {{item.bargainVipPrice}} 元
														/{{item.specsNum}}{{item.unitName}}
													</view>
												</view>
												<view class="info-top">
													<view class="topsecond">
														<text>数量:</text>
														<text style="margin-left: 10rpx;"
															v-if="item.quantity">{{item.quantity}}</text>
														<text style="margin-left: 15rpx;"
															v-if="item.bargainCanBuyQuantity">特价数量:{{item.bargainCanBuyQuantity}}</text>
													</view>
												</view>
												<view class="info-top"
													v-if="item.merchantCouponMoney || item.couponMerchantPayMoney">
													<view class="topsecond" style="color:#ff7b00;">
														<text>优惠券优惠:</text>
														<text style="margin-left: 10rpx;"
															v-if="item.merchantCouponMoney">-{{item.merchantCouponMoney}}</text>
														<text style="margin-left: 10rpx;"
															v-if="item.couponMerchantPayMoney">(-{{item.couponMerchantPayMoney}})</text>
													</view>
												</view>
												<view class="info-top">
													<view class="topsecond" style="color:#ff7b00;">
														<text>金额合计:{{ item.merchantGoodsVipMoney}}</text>
													</view>
												</view>
												<view class="info-top" v-if="item.specsRemarkList.length"
													v-for="(remk,index) in item.specsRemarkList">
													<view class="topsecond">
														备注{{item.specsRemarkList.length>1?index+1:''}}:{{remk}}
													</view>
												</view>
											</view>
										</view>
									</view>
									<view class=""
										style="margin-left: 80rpx;font-size: 30rpx;font-weight:bold;color: #000;font-weight: 500;display: flex;justify-content: space-between;">
										<view class="">
											{{item.specsName}}
										</view>
									</view>
									<view class="commodityboxA">
										<view class="dottedline">
										</view>
										<view class="infoboxa">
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
													作废时间
												</view>
												<view class="">
													{{item.cancelOrderTime}}
												</view>
											</view>
											<view class="info-t" v-if="item.cancelOrderTime">
												<view class="">
													作废人
												</view>
												<view class="">
													{{item.cancelByName}}
												</view>
											</view>
											<view class="info-t" v-if="item.cancelOrderTime">
												<view class="">
													作废理由
												</view>
												<view class="">
													{{item.cancelContext}}
												</view>
											</view>
											<view class="info-t" v-if="item.optPosition">
												<view class="">
													位置
												</view>
												<view class="">
													{{item.optPosition}}
												</view>
											</view>
										</view>
										<!-- 					<view class="bu-list">
											<view class="bu-l" v-if="item.tidyUpStatus==1 && !item.cancelOrderTime"
												@click.stop="cargoClick(item,1)">
												取 货
											</view>
										</view> -->
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="" style="height: 120rpx;" v-if="batchList.length">
		</view>
		<view class="listButton" v-if="checkPermi(['ddpszfcz']) && batchList.length">
			<!-- 	<view class="bu-l" @click="cargoClick(null,1,true)">
				批量理货
			</view> -->
			<view class="bu-l" @click="cargoClick(null,2,true)">
				批量作废
			</view>
		</view>
		<u-popup :show="tidyshowB" @close="tidycloseB" @open="tidyopenB" mode="center" :round="20">
			<view class="tidyboxB">
				<h4 style="margin-bottom: 10rpx;">
					{{arrFlag?'到货：到货位置输入(可以为空)': apitype==1? '理货：商品规格位置输入(可以为空)':apitype==2?'作废:作废原因(可以为空)':'发货:发货位置输入(可以为空)'}}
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
		awaitingPickupDetailList,
		deliveryGoodsCance,
		getMerchantLineDetail,
		arriveGoods,
		pickUpGoods
	} from "@/api/system/userOrder"
	import config from '@/config'
	export default {
		data() {
			return {
				info: {},
				itemQuery: {},
				optPosition: '',
				apitype: '',
				tidyshowB: false,
				op: {},
				infoList: [],
				product: {},
				semiproduct: {},
				apFlag: false,
				batchList: [],
				type: '',
				pickFlag: false,
				arrivedFlag: false,
				arrFlag: false,
				merchantLineIdList: []
			}
		},
		filters: {
			fliterOrderState(val) {
				let str = ''
				if (val == 1) {
					str = '待取货'
				} else if (val == 2) {
					str = '待到货'
				} else if (val == 4) {
					str = '配送完成'
				} else if (val == -1) {
					str = '未发货'
				} else if (val == 0) {
					str = '配送中'
				}
				return str
			}
		},
		onLoad(op) {
			this.op = op
			this.type = op.type
			this.fncapShoppingorderDetail(op)
		},
		methods: {
			fncapShoppingorderDetail(op) {
				this.product = {}
				this.semiproduct = {}
				this.batchList = []
				this.specsIdList = []
				// let opapi = op.type == 4 ? getMerchantLineDetail : awaitingPickupDetailList
				awaitingPickupDetailList({
					merchantLineId: op.merchantLineId,
				}).then(res => {
					if (res.code == 200) {
						const groupedOrders = {};
						const groupedOrdersA = {};
						if (res.data.commodityInfo?.length) {
							res.data.commodityInfo.forEach(item => {
								const {
									commodityId
								} = item;
								if (item.commodityType === 1) {
									if (!this.product[commodityId + 'commodityId']) {
										this.product[commodityId + 'commodityId'] = [];
									}
									this.product[commodityId + 'commodityId'].push(item);
								}
								if (item.commodityType === 2) {
									if (!this.semiproduct[commodityId + 'commodityId']) {
										this.semiproduct[commodityId + 'commodityId'] = [];
									}
									this.semiproduct[commodityId + 'commodityId'].push(item);
								}
								if (item.commodityComboImg) {
									item.listImg = JSON.parse(item.commodityComboImg).map(itema => {
										return config.baseUrl + itema
									})
								}
							})
						}
						this.info = res.data
						// this.infoList = res.rows
						// this.info = res.rows[0]
					}
				})
			},
			checkboxChange() {
				this.$nextTick(() => {
					this.batchList = []
					this.info.commodityInfo.forEach(item => {
						if (item.checkboxValue?.length) {
							this.batchList.push({
								childOrderId: item.childOrderId,
								childOrderGoodsId: item
									.childOrderGoodsId,
								specsId: item.specsId,
								childOrderId: item.childOrderId,
							})
						}
					})
				})
			},
			cargoClick(item, apitype, flag = false) {
				this.apFlag = flag
				this.tidyshowB = true
				this.apitype = apitype
				this.optPosition = ''
				if (!flag) {
					this.itemQuery = item
				} else {
					const specsIdList = []
					this.info.commodityInfo.forEach(item => {
						if (item.checkboxValue?.length) {
							specsIdList.push({
								childOrderId: item.childOrderId,
								childOrderGoodsId: item
									.childOrderGoodsId,
								specsId: item.specsId,
								childOrderId: item.childOrderId,
							})
						}
					})
					this.specsIdList = specsIdList
				}
			},
			subClick() {
				let queryList = []
				if (this.arrFlag) {
					queryList = {
						merchantLineIdList: this.merchantLineIdList,
						optPosition: this.optPosition
					}
				} else if (!this.apFlag) {
					let query = {
						childOrderId: this.itemQuery.childOrderId,
						childOrderGoodsId: this.itemQuery.childOrderGoodsId,
						specsId: this.itemQuery.specsId,
						optPosition: this.optPosition,
					}
					queryList.push(query)
				} else {
					this.specsIdList.forEach(item => {
						item.optPosition = this.optPosition
					})
					queryList = this.specsIdList
				}
				console.log('queryList', queryList);
				let api = this.arrFlag ? arriveGoods : deliveryGoodsCance
				api(queryList).then(res => {
					if (res.code == 200) {
						uni.showToast({
							title: '提交成功',
							icon: "none"
						})
						this.tidyshowB = false
						this.batchList = []
						this.fncapShoppingorderDetail(this.op)
					}
				})
			},
			tidycloseB() {
				this.tidyshowB = false
				this.arrFlag = false
			},
			tidyopenB() {},
			handlePhone(Phone) {
				if (!Phone) {
					uni.showToast({
						title: '该商户暂无联系方式',
						icon: 'none'
					})
					return
				}
				this.makeCall(Phone)
			},
			makeCall(phoneNumber) {
				// console.log(phoneNumber)
				plus.android.requestPermissions(
					['android.permission.CALL_PHONE'],
					function(resultObj) {
						let result = 0
						for (let i = 0; i < resultObj.granted.length; i++) {
							let grantedPremission = resultObj.granted[i]
							console.log('已获取权限', grantedPremission)
							result = 1
						}
						for (let i = 0; i < resultObj.deniedPresent.length; i++) {
							let deniedPresentPremission = resultObj.deniedPresent[i]
							console.log('拒绝本次申请的权限', deniedPresentPremission)
							result = 0
						}
						for (let i = 0; i > resultObj.deniedAlways.length; i++) {
							let deniedAlwaysPremission = resultObj.deniedAlways[i]
							console.log('永久拒绝申请的权限', deniedAlwaysPremission)
							result = -1
						}
						if (result == 1) {
							uni.makePhoneCall({
								phoneNumber,
								success: (res) => {
									console.log('拨打电话成功')
								},
								fail: (err) => {
									console.log('拨打电话失败')
								}
							})
						} else {
							uni.showToast({
								icon: 'none',
								title: '您已禁止拨打电话'
							})
						}
					},
					function(err) {
						uni.showToast({
							icon: 'none',
							title: '申请权限错误：' + err.code + " = " + err.message
						})
					}
				)
			},
			handlenavigation(lat, lng, name, address) {
				if (!lat || !lng) {
					uni.showToast({
						title: '该商户暂无地址导航',
						icon: 'none'
					})
					return
				}
				uni.openLocation({
					latitude: lat * 1,
					longitude: lng * 1,
					scale: 18,
					name,
					address,
					success: () => {
						console.log('地图导航已打开');
					},
					fail: (error) => {
						console.error('打开地图导航失败', error);
					}
				});
			},
			pickupClick() {
				let merchantLineIdList = []
				merchantLineIdList.push(this.info.merchantLineId)
				this.merchantLineIdList = merchantLineIdList
				if (this.type == 4) {
					this.tidyshowB = true
					this.arrFlag = true
					this.optPosition = ''
					return
				}
				let that = this
				uni.showModal({
					content: this.type == 4 ? '确认到货' : '确认取货',
					icon: 'none',
					success(res) {
						if (res.confirm) {
							let sapi = this.type == 4 ? arriveGoods :
								pickUpGoods
							sapi({
								merchantLineIdList
							}).then(res => {
								if (res.code == 200) {
									uni.showToast({
										title: that.type == 4 ? '到货成功' : '取货成功',
										icon: "none",
										duration: 3000
									})
									this.fncapShoppingorderDetail(this.op)
								}
							}).catch(rev => {
								uni.showToast({
									title: rev,
									icon: "none"
								})
							})
						}
					},
				})
			},
			pickClick() {
				this.pickFlag = !this.pickFlag
			},
			arrivedClick() {
				this.arrivedFlag = !this.arrivedFlag
			},
		}
	}
</script>

<style lang="scss" scoped>
	.tophead {
		padding: 20rpx 30rpx;
		display: flex;
		justify-content: space-between;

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

		border-radius: 20rpx;
	}

	.listButton {
		position: fixed;
		bottom: 0;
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
		padding-bottom: 10rpx;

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
				width: 80%;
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

			.itedisicon {
				image {
					width: 60rpx;
					height: 60rpx;
					margin-left: 20rpx;
				}
			}
		}

		.infoboxa {
			color: #999;
			font-size: 26rpx;
			font-weight: 500;

			.info-ttop {
				display: flex;
				align-items: center;
				justify-content: space-between;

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

			.info-t {
				display: flex;
				justify-content: space-between;
				align-items: center;
				height: 50rpx;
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

		.commoditybox {
			display: flex;
			padding: 20rpx 0;
			// padding-right: 0;
			box-sizing: border-box;

			.itemb-img {
				width: 25%;
				margin-left: 5rpx;

				image {
					border-radius: 20rpx;
					width: 100%;
					height: 170rpx;
				}
			}

			.itemb-info {
				// width: 65%;
				padding: 10rpx 15rpx;
				padding-right: 0;
				box-sizing: border-box;
				flex: 1;

				.linetop {
					display: flex;
					flex-direction: column;
					// justify-content: space-between;
					height: 100%;

					.info-top {
						display: flex;
						justify-content: space-between;
						align-items: center;
						min-height: 45rpx;

						// margin-bottom: 15rpx;
						.topfirst {
							font-size: 30rpx;
							font-weight: bold;
						}

						.topsecond {
							font-size: 28rpx;
							color: #A5A5A5;
						}
					}
				}


			}
		}

		.commodityboxA {
			margin-top: 10rpx;
			margin-left: auto;
			margin-right: 0;
			// display: flex;
			// // flex-direction: column;
			// justify-content: flex-end;
			width: 87%;

			.dottedline {
				border-top: 1px solid #ccc;
				width: 100%;
				height: 0;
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
				}
			}

			.bu-list {
				margin: 20rpx 0;
				display: flex;
				justify-content: space-between;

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