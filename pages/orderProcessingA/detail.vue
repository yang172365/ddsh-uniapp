<template>
	<view class="">
		<!-- 		<view class="" style="padding: 20rpx 30rpx;">
			<h2>订单状态:{{info.merchantOrderState|fliterOrderState}}</h2>
		</view> -->
		<view class="" style="padding: 10rpx 30rpx;margin-top: 20rpx;">
			<view class="cardbox">
				<view class="cardtop"></view>
				<view class="" style="padding:5rpx 25rpx">
					<view class="infoboxa">
						<view class="info-ttop">
							<view class="info-t" style="color: #000;font-size: 32rpx;font-weight: 600;">
								<view class="">
									{{info.merchantOrderState|fliterOrderState}}
								</view>
							</view>
							<view class="contact" v-if="info.questionState==2">
								问题单子
							</view>
						</view>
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
							<view class="" style="display: flex;align-items: center;">
								{{info.customerPhone}}
								<view class="itedisicon" @click="handlePhone(info.customerPhone)">
									<image src="/static/images/contact.png" mode=""></image>
								</view>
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
								订单号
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
						<view class="info-t" v-if="info.optPosition">
							<view class="">
								位置
							</view>
							<view class="">
								{{info.optPosition}}
							</view>
						</view>
						<view class="info-t" style="color: #ff7b00"
							v-if="info.orderMerchantCouponMoney!=0 || info.orderCouponMerchantPayMoney!=0">
							<view class="">
								优惠券总计
							</view>
							<view class="">
								-{{info.orderMerchantCouponMoney}}(-{{info.orderCouponMerchantPayMoney}})
							</view>
						</view>
						<view class="info-t" style="color: #ff7b00">
							<view class="">
								订单金额合计
							</view>
							<view class="">
								{{info.merchantVipMoneyPictrue}}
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
						<view class="info-t" v-if="info.realDeliveryTime">
							<view class="">
								实际发货时间
							</view>
							<view class="">
								{{info.realDeliveryTime}}
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="" style="padding: 10rpx 30rpx;">
			<view class="cardbox">
				<view class="cardtop"></view>
				<view class="" style="padding:5rpx 25rpx">
					<view style="" v-for="(item,index) in 2" :key="index"
						:style="{display:index==0 && !info.deliveryMerchantName?'none':''}">
						<view class="cardcontent">
							<view class="vtitle">
								<!--index == 0 取货 -->
								{{ index == 0 ? ''+info.deliveryMerchantName:''+info.specsMerchantName}}
							</view>
							<view class="itedisicon"
								@click="handlenavigation(index == 0 ? info.deliveryMerchantLat:info.specsMerchantLat,index == 0 ? info.deliveryMerchantLng:info.specsMerchantLng,index == 0 ? info.deliveryMerchantName:info.specsMerchantName,index == 0 ? info.deliveryMerchantAddress:info.specsMerchantAddress)">
								<image src="/static/images/naviga.png" mode=""></image>
							</view>
							<view class="itedisicon"
								@click="handlePhone(index == 0 ? info.deliveryMerchantPhone:info.specsMerchantPhone)">
								<image src="/static/images/contact.png" mode=""></image>
							</view>
							<!-- 		<view class="contact" @click="handlePhone">
								联系商家
							</view>
							<view class="navig" @click="handlenavigation">
								导航
							</view> -->
							<!-- 		<u-button type="primary" text="联系商家" style="width: 140rpx;margin: 0;"></u-button>
						<u-button type="primary" text="导航" style="width: 140rpx;margin: 0;"></u-button> -->
						</view>
						<view class="vtitleaddress">
							{{index == 0 ? '商家地址:'+info.deliveryMerchantAddress:'商家地址:'+info.specsMerchantAddress}}
						</view>
						<!-- <view class="dottedline"></view> -->
					</view>

					<view class="contactList">
						<view class="contact" @click="fncgetMerchantLineDetail"
							v-if="checkPermi(indextype==5? ['shddqhckpsxx']:indextype==1000?['shddzzlckpsxx']:['shddfhckpsxx'])">
							查看配送信息
						</view>
						<view class="bu-l" @click.stop="cargoClick(info,3)"
							v-if="checkPermi(indextype==5? ['shddqhfhcz']:['shddfhfhcz']) &&  orderType!=7 && indextype!=1000 && !info.realDeliveryTime && !info.cancelOrderTime">
							>
							发 货
						</view>
					</view>
				</view>
			</view>
		</view>
		<!-- 		<view class="resMsg" v-html="resMsg">
		</view> -->
		<view class="" style="padding: 10rpx 30rpx;">
			<view class="cardbox">
				<view class="cardtop"></view>
				<view class="" v-for="pro in 2">
					<view style="padding:5rpx 25rpx"
						v-if="pro==1? Object.keys(product).length:Object.keys(semiproduct).length">
						<view style="">
							<view class="cardcontent" style="margin-bottom: 20rpx;">
								<h3 style="margin-left: 20rpx;">{{pro==1?'商品信息':'半成品信息'}}</h3>
							</view>
							<view class="dottedline"></view>
						</view>
						<view class="" v-for="(group, commodityId) in pro==1?product:semiproduct" :key="commodityId">
							<view class="" style="display: flex;padding: 0 20rpx;"
								:style="{'justify-content':pro==2?'space-between':''}">
								<view class="" style="display: flex;align-items: baseline;">
									<h3 style="margin-left: 30rpx;margin:20rpx 0;" v-if="pro==2">{{group[0].foodName}}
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
									<view class=""
										v-if="checkPermi(['shddqhlhcz','shddqhzfcz','shddfhzfcz','shddfhlhcz'])">
										<u-checkbox-group v-model="item.checkboxValue" placement="column"
											@change="checkboxChange">
											<u-checkbox activeColor="#e52309"
												:disabled="orderType==7 || info.realDeliveryTime || info.cancelOrderTime"
												:customStyle="{marginBottom: '8px'}">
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
											<view class="info-top">
												<view class="topsecond" style="color: #000;"
													v-if="item.bargainVipPrice">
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
									<view class="bu-list" v-if="orderType!=7">
										<view class="bu-l"
											v-if="checkPermi(indextype==5? ['shddqhlhcz']:['shddfhlhcz']) && item.tidyUpStatus==1 && !item.cancelOrderTime && indextype!=1000"
											@click.stop="cargoClick(item,1)">
											理 货
										</view>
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
		<view class="listButton"
			v-if="batchList.length && checkPermi(['shddqhlhcz','shddfhlhcz','shddqhzfcz','shddfhzfcz','shddzzlzf'])">
			<view class="bu-l" @click="cargoClick(null,1,true)"
				v-if="checkPermi(indextype==5? ['shddqhlhcz']:['shddfhlhcz']) && indextype!=1000">
				批量理货
			</view>
			<view class="bu-l" @click="cargoClick(null,2,true)"
				v-if="checkPermi(indextype==5? ['shddqhzfcz']:indextype==1000?['shddzzlzf']:['shddfhzfcz'])">
				批量作废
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
		<u-popup :show="tidyshowC" @close="tidycloseC" @open="tidyopenC" mode="center" :round="20">
			<view class="tidyboxC">
				<view class="resMsgscroll">
					<view v-for="(item,index) in resMsg" :key="index" class="resMsgbox">
						<view v-for="(itema,indexa) in item.line" :key="indexa"
							:style="{ color: itema.status  ? '#17a2b8' : '' }">
							{{itema.val}}
							<view class="dottedline" v-if="itema.status">
							</view>
						</view>
					</view>
				</view>
				<view class="bu-l" @click="printClick(info)">
					打 印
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
		getMerchantLineDetail,
		printChildOrderLineInfo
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
				tidyshowC: false,
				op: {},
				batchList: [],
				specsIdList: [],
				apFlag: false,
				resMsg: '',
				product: {},
				semiproduct: {},
				orderType: '',
				indextype: ''
			}
		},
		filters: {
			fliterOrderState(val) {
				let str = ''
				if (val == 1) {
					str = '待支付'
				} else if (val == 2) {
					str = '待处理'
				} else if (val == 3) {
					str = '待发货'
				} else if (val == 4) {
					str = '待取货'
				} else if (val == 5) {
					str = '配送中'
				} else if (val == 6) {
					str = '已入库'
				} else if (val == 7) {
					str = '待自提'
				} else if (val == 8) {
					str = '待到家'
				} else if (val == 9) {
					str = '已完成'
				} else if (val == 10) {
					str = '已作废'
				} else if (val == 30) {
					str = '已到货'
				} else if (val == 98) {
					str = '已关闭'
				} else if (val == 99) {
					str = '支付失败'
				}
				return str
			}
		},
		onLoad(op) {
			this.op = op
			this.indextype = op.indextype
			console.log('op', op);
			this.fncapShoppingorderDetail(op)
			// this.fncgetMerchantLineDetail(op)
			this.orderType = op.orderType
		},
		methods: {
			fncapShoppingorderDetail(op) {
				this.product = {}
				this.semiproduct = {}
				this.batchList = []
				this.specsIdList = []
				console.log(111, {
					childOrderId: op.childOrderId,
					orderType: op.orderType,
				});
				apShoppingorderDetail({
					childOrderId: op.childOrderId,
					orderType: op.orderType,
				}).then(res => {
					console.log('res', res);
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
						let productList = Object.values(this.product).flat();
						let semiproductList = Object.values(this.semiproduct).flat();
						this.info = res.data
					}
				})
			},
			fncgetMerchantLineDetail() {
				getMerchantLineDetail({
					childOrderId: this.op.childOrderId,
				}).then(res => {
					console.log('res', res);
					this.tidyshowC = true
					res.data.forEach(item => {
						item.line = []
						item.lineList.forEach(itema => {
							item.line.push({
								val: itema
							})
						})
						if (item.line.length > 5 && item.statusMessage) {
							item.line.splice(5, 0, {
								val: item.statusMessage,
								status: 1
							});
						}
					})
					this.resMsg = res.data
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
					console.log('this.batchList', this.batchList);
				})
			},
			cargoClick(item, apitype, flag = false) {
				console.log('item', item);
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
				if (!this.apFlag) {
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
				let api = this.apitype == 1 ? compute : this.apitype == 2 ? cance : delivery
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
			},
			tidycloseC() {
				this.tidyshowC = false
			},
			tidyopenB() {},
			tidyopenC() {},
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
			printClick() {
				printChildOrderLineInfo({
					childOrderId: this.op.childOrderId
				}).then(res => {
					if (res.code == 200) {
						uni.showToast({
							title: '打印成功',
							icon: "none"
						})
						this.tidyshowC = false
					}
				})
			}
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

	.tidyboxC {
		padding: 20rpx 30rpx;
		box-sizing: border-box;
		width: 80vw;
		min-height: 40rpx;
		height: auto;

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
			margin-top: 20rpx;
		}

		.resMsgscroll {
			max-height: 70vh;
			height: auto;
			overflow-y: auto;
			padding: 0 5rpx;

			.resMsgbox {
				padding: 20rpx 30rpx;
				// border: 1rpx solid red;
				box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.7);
				border-radius: 20rpx;
				margin-bottom: 20rpx;
				color: #666;
				font-size: 30rpx;

				.dottedline {
					border-top: 1px dashed #000;
					width: 100%;
					height: 0;
				}
			}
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

				.contact {
					color: white;
					text-align: center;
					height: 60rpx;
					line-height: 60rpx;
					width: 150rpx;
					background: linear-gradient(45deg, #ff9500, #ffd700);
					border-radius: 30rpx;
				}
			}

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
				justify-content: flex-end;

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

		.contactList {
			display: flex;
			justify-content: space-between;

			.contact {
				color: white;
				text-align: center;
				height: 60rpx;
				line-height: 60rpx;
				width: 200rpx;
				background: linear-gradient(45deg, #ff9500, #ffd700);
				border-radius: 30rpx;
			}

			.bu-l {
				// text-align: center;
				color: white;
				font-size: 26rpx;
				font-size: 500;
				padding: 15rpx 30rpx;
				background-color: #e52309;
				border-radius: 20rpx;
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