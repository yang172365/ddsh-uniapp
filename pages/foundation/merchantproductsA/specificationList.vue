<template>
	<view class="u-page">
		<!-- <h3>{{merchantName+'商家 '+commodityName+' 商品 '}}规格管理</h3> -->
		<h2 style="text-align: center;">商品-规格管理</h2>
		<h2 style="text-align: center;">{{'【'+commodityName+'】' +merchantName}}</h2>
		<view class="pagebox">
			<view class="linbox">
				<h3>基础规格</h3>
				<view class="bu-l" @click="add(1)"
					v-if="!baseSpecs.length && checkPermi(['bus:commodityMerchantSpecs:addSpecsOne'])">
					新增规格
				</view>
			</view>
			<view class="box" v-for="(item,index) in baseSpecs" :key="item.id">
				<view class="boxone">
					<view class="leftbox">
						<image :src="item.imgUrl[0]" mode=""></image>
					</view>
					<view class="rightbox">
						<h3><span style="color:#ff7f00">标签:</span>{{item.info1}}</h3>
						<h3><span style="color:#ff7f00">备注:</span>{{item.remark}}</h3>
						<h3><span style="color:#ff7f00">规格名称:</span>{{item.specsName}}</h3>
					</view>
				</view>
				<view class="" style="margin-top: 20rpx;">
					<view class="textd">
						<h3><span style="color:#ff7f00">规格/单位:</span>{{item.specsNum+'/'+item.unitName}}</h3>
						<h3><span style="color:#ff7f00">成本价:</span>{{item.inPrice}}元</h3>
					</view>
					<view class="textd">
						<h3><span style="color:#ff7f00">VIP价:</span>{{item.vipPrice}}元</h3>
						<h3><span style="color:#ff7f00">价格:</span>{{item.price}}元</h3>
					</view>
					<view class="">
						<h3><span style="color:#ff7f00">理货时长:</span>{{item.tallyTime}}分</h3>
					</view>
				</view>
				<h4 style="margin: 30rpx 0;">销售方式</h4>
				<view class="">
					<view class="textd">
						<h3>{{item.saleType == 1?"常规":item.saleType == 2?'次日达':'预定'}}</h3>
						<h3 v-if="item.saleType == 1 && item.canSaleOne==1"><span
								style="color:#ff7f00">延长天数:</span>{{item.saleDaysOne}}</h3>
					</view>
					<view class="textd" v-if="item.saleType == 1">
						<h3><span style="color:#ff7f00">库存:</span>{{item.stockShow}}</h3>
						<h3><span style="color:#ff7f00">已购未发货:</span>{{item.stockBuyUnshipped}}</h3>
					</view>
					<view class="textd">
						<h3><span style="color:#ff7f00">预售库存:</span>{{item.stockPresale}}</h3>
						<h3><span style="color:#ff7f00">已购:</span>{{item.stockPresaleBuy}}</h3>
					</view>
					<view class="textd">
						<h3 v-if="item.saleType == 1 && item.inventorySetting.includes('2')">
							<span style="color:#ff7f00">下单截止时间:</span>{{item.orderOneEndTime}}
						</h3>
						<h3 v-if="item.saleType==2"><span style="color:#ff7f00">下单截止时间:</span>{{item.orderTwoEndTime}}
						</h3>
						<h3 v-if="item.saleType==3"><span style="color:#ff7f00">下单截止时间:</span>{{item.orderThreeEndTime}}
						</h3>
						<h3 v-if="(item.saleType == 1 || item.saleType == 2) && item.inventorySetting.includes('2')">
							<span style="color:#ff7f00">备货时长:</span>{{item.stockTime}}
						</h3>
						<h3 v-if="item.saleType == 3"><span style="color:#ff7f00">备货天数:</span>{{item.tallyDays}}</h3>
					</view>
				</view>
				<view class="bottbu">
					<view class="bu-l" @click="editFoundation(item)"
						v-if="checkPermi(['bus:commodityMerchantSpecs:updateBaseSpecs'])">
						基础信息
					</view>
					<view class="bu-l" @click="editServe(item)"
						v-if="checkPermi(['bus:commodityMerchantSpecs:updateSpecsInfo'])">
						规格信息
					</view>
					<view class="bu-l"
						v-if="item.shareStock != 1 && checkPermi(['bus:commodityMerchantSpecs:updateSpecsSaleType'])"
						@click="editIdea(item)">
						销售方式
					</view>
					<view class="bu-l"
						v-if="item.shareStock != 1 && checkPermi(['bus:commodityMerchantSpecs:updateStock'])"
						@click="setUpStock(item)">
						设置库存
					</view>
					<view class="bu-l" @click="setUpBargain(item)"
						v-if="checkPermi(['bus:commodityMerchantSpecs:updateSpecialPrice'])">
						设置特价
					</view>
					<view class="bu-l"
						v-if="item.bargain != 0 && checkPermi(['bus:commodityMerchantSpecs:closeSpecialPrice'])"
						@click="changeBargain(item)">
						关闭特价
					</view>
					<view class="bu-l" @click="deleteSpecs(item)"
						v-if="checkPermi(['bus:commodityMerchantSpecs:removeSpecsOne'])">
						删 除
					</view>
				</view>
			</view>
			<view class="linbox">
				<h3>销售规格</h3>
				<view class="bu-l" @click="add(2)" v-if="checkPermi(['bus:commodityMerchantSpecs:addSpecsOne'])">
					新增规格
				</view>
			</view>
			<view class="box" v-for="(item,index) in specsList" :key="item.id">
				<view class="boxone">
					<view class="leftbox">
						<image :src="item.imgUrl[0]" mode=""></image>
					</view>
					<view class="rightbox">
						<h3><span style="color:#ff7f00">标签:</span>{{item.info1}}</h3>
						<h3><span style="color:#ff7f00">备注:</span>{{item.remark}}</h3>
						<h3><span style="color:#ff7f00">规格名称:</span>{{item.specsName}}</h3>
					</view>
				</view>
				<view class="boxtwo">
					<!-- <h3>{{item.saleElsewhere==1?'允许':item.circulation==2?'可流转':item.shelves==1?'上架':''}}</h3> -->
					<view class="">
						<view class="" style="margin-top: 20rpx;">
							{{item.realyStatus | fliterrealyStatus}}
							<text style="color:red;margin-left: 20rpx;">{{item.statusMessage}}</text>
						</view>
					</view>
					<view class="bu-l" @click="stateClick(item)">
						状态切换
					</view>
				</view>

				<view class="" style="margin-top: 20rpx;">
					<view class="textd">
						<h3><span style="color:#ff7f00">规格/单位:</span>{{item.specsNum+'/'+item.unitName}}</h3>
						<h3><span style="color:#ff7f00">成本价:</span>{{item.inPrice}}元</h3>
					</view>
					<view class="textd">
						<h3><span style="color:#ff7f00">VIP价:</span>{{item.vipPrice}}元</h3>
						<h3><span style="color:#ff7f00">价格:</span>{{item.price}}元</h3>
					</view>
					<view class="">
						<h3><span style="color:#ff7f00">理货时长:</span>{{item.tallyTime}}分</h3>
					</view>
				</view>
				<h4 style="margin: 30rpx 0;">销售方式</h4>
				<view class="">
					<view class="textd">
						<h3>{{item.saleType == 1?"常规":item.saleType == 2?'次日达':'预定'}}</h3>
						<h3 v-if="item.saleType == 1 && item.canSaleOne==1"><span
								style="color:#ff7f00">延长天数:</span>{{item.saleDaysOne}}</h3>
					</view>
					<view class="textd" v-if="item.saleType == 1">
						<h3><span style="color:#ff7f00">库存:</span>{{item.stockShow}}</h3>
						<h3><span style="color:#ff7f00">已购未发货:</span>{{item.stockBuyUnshipped}}</h3>
					</view>
					<view class="textd">
						<h3><span style="color:#ff7f00">预售库存:</span>{{item.stockPresale}}</h3>
						<h3><span style="color:#ff7f00">已购:</span>{{item.stockPresaleBuy}}</h3>
					</view>
					<view class="textd">
						<h3 v-if="item.saleType == 1 && item.inventorySetting.includes('2')">
							<span style="color:#ff7f00">下单截止时间:</span>{{item.orderOneEndTime}}
						</h3>
						<h3 v-if="item.saleType==2"><span style="color:#ff7f00">下单截止时间:</span>{{item.orderTwoEndTime}}
						</h3>
						<h3 v-if="item.saleType==3"><span style="color:#ff7f00">下单截止时间:</span>{{item.orderThreeEndTime}}
						</h3>
						<h3 v-if="(item.saleType == 1 || item.saleType == 2) && item.inventorySetting.includes('2')">
							<span style="color:#ff7f00">备货时长:</span>{{item.stockTime}}
						</h3>
						<h3 v-if="item.saleType == 3"><span style="color:#ff7f00">备货天数:</span>{{item.tallyDays}}</h3>
					</view>
				</view>
				<view class="bottbu">
					<view class="bu-l" @click="editFoundation(item)"
						v-if="checkPermi(['bus:commodityMerchantSpecs:updateBaseSpecs'])">
						基础信息
					</view>
					<view class="bu-l" @click="editServe(item)"
						v-if="checkPermi(['bus:commodityMerchantSpecs:updateSpecsInfo'])">
						规格信息
					</view>
					<view class="bu-l"
						v-if="item.shareStock != 1 && checkPermi(['bus:commodityMerchantSpecs:updateSpecsSaleType'])"
						@click="editIdea(item)">
						销售方式
					</view>
					<view class="bu-l"
						v-if="item.shareStock != 1 && checkPermi(['bus:commodityMerchantSpecs:updateStock'])"
						@click="setUpStock(item)">
						设置库存
					</view>
					<view class="bu-l" @click="setUpBargain(item)"
						v-if="checkPermi(['bus:commodityMerchantSpecs:updateSpecialPrice'])">
						设置特价
					</view>
					<view class="bu-l"
						v-if="item.bargain != 0 && checkPermi(['bus:commodityMerchantSpecs:closeSpecialPrice'])"
						@click="changeBargain(item)">
						关闭特价
					</view>
					<view class="bu-l" @click="deleteSpecs(item)"
						v-if="checkPermi(['bus:commodityMerchantSpecs:removeSpecsOne'])">
						删 除
					</view>
				</view>
			</view>
		</view>

		<baseDialogVue ref="base" @successgetList="getList" />
		<specificationsDialogVue ref="specifications" @successgetList="getList" />
		<saleDialogVue ref="sale" @successgetList="getList" />
		<inventoryDialogVue ref="inventory" @successgetList="getList" />
		<specialDialogVue ref="special" @successgetList="getList" />
		<stateDialogVue ref="state" @successgetList="getList" />
	</view>
</template>

<script>
	import {
		getInfoByCommodityMerchantId,
		commodityMerchantSpecsRemoveSpecsOne,
		commodityMerchantSpecsRemoveSpecsFive,
		commodityMerchantSpecsCloseSpecialPrice
	} from "@/api/system/bus"
	import {
		uploadImgA,
	} from "@/api/system/userOrder.js"
	import {
		toast
	} from '@/utils/common'
	import {
		getToken
	} from '@/utils/auth'
	import config from '@/config'
	import baseDialogVue from "./baseDialog.vue"
	import specificationsDialogVue from "./specificationsDialog.vue"
	import saleDialogVue from "./saleDialog.vue"
	import inventoryDialogVue from "./inventoryDialog.vue"
	import specialDialogVue from "./specialDialog.vue"
	import stateDialogVue from "./stateDialog.vue"
	export default {
		data() {
			return {
				merchantName: '',
				commodityName: '',
				commodityType: '',
				commodityMerchantId: '',
				isPlant: '',
				businessTimeDay: '',
				pmBusinessTimeDay: '',
				salesArea: '',
				circulation: '',
				baseSpecs: [],
				specsList: [],
			}
		},
		onLoad(options) {
			this.merchantName = options.merchantName
			this.commodityName = options.commodityName
			this.commodityType = options.commodityType
			this.commodityMerchantId = options.commodityMerchantId
			this.isPlant = options.isPlant
			this.getList()
		},
		filters: {
			fliterrealyStatus(val) {
				let str = ''
				if (val == 1) {
					str = '出库'
				} else if (val == 2) {
					str = '下架'
				} else if (val == 3) {
					str = '上架'
				} else if (val == 4) {
					str = '流转'
				} else if (val == 5) {
					str = '外售'
				}
				return str
			}
		},
		components: {
			baseDialogVue,
			specificationsDialogVue,
			saleDialogVue,
			inventoryDialogVue,
			specialDialogVue,
			stateDialogVue
		},
		mounted() {

		},
		methods: {
			getList() {
				let data = `${this.commodityType}/${this.commodityMerchantId}`
				getInfoByCommodityMerchantId(data).then(res => {
					this.businessTimeDay = res.data.businessTimeDay
					this.pmBusinessTimeDay = res.data.pmBusinessTimeDay
					this.salesArea = res.data.salesArea
					this.circulation = res.data.circulation
					this.baseSpecs = []
					if (res.data.baseSpecs) {
						this.baseSpecs.push(res.data.baseSpecs)
					}
					this.baseSpecs = this.baseSpecs.map(val => {
						let imgUrl = []
						if (val.thumbnail) {
							imgUrl = JSON.parse(val.thumbnail).map(item => {
								return config.baseUrl + item
							})
						}
						let inventorySetting = []
						if (val.saleType == 1) {
							if (val.stockState == 1) {
								if (val.stockPresaleState == 1) {
									inventorySetting = ['1', '2']
								} else {
									inventorySetting = ['1']
								}
							} else {
								inventorySetting = ['2']
							}
						} else {
							inventorySetting = ['2']
						}
						let remarkList = val.remark ? val.remark.split(';').map(item => {
							return {
								remark: item
							}
						}) : []
						return {
							...val,
							imgUrl,
							remarkList,
							inventorySetting,
							businessTimeDay: this.businessTimeDay,
							pmBusinessTimeDay: this.pmBusinessTimeDay,
						}
					})
					console.log('baseSpecs', this.baseSpecs);
					this.specsList = res.data.specsList.map(val => {
						let imgUrl = []
						if (val.thumbnail) {
							imgUrl = JSON.parse(val.thumbnail).map(item => {
								return config.baseUrl + item
							})
						}
						let inventorySetting = []
						if (val.saleType == 1) {
							if (val.stockState == 1) {
								if (val.stockPresaleState == 1) {
									inventorySetting = ['1', '2']
								} else {
									inventorySetting = ['1']
								}
							} else {
								inventorySetting = ['2']
							}
						} else {
							inventorySetting = ['2']
						}
						let remarkList = val.remark ? val.remark.split(';').map(item => {
							return {
								remark: item
							}
						}) : []
						return {
							...val,
							imgUrl,
							remarkList,
							isSaleElsewhere: val.saleElsewhere ? true : false,
							isCirculation: val.circulation == 2 ? true : false,
							isShelves: val.shelves ? true : false,
							isCanSaleOne: val.canSaleOne == 1 ? true : false,
							isRecommendByMerchant: val.recommendByMerchant == 1 ? true : false,
							isRecommendOriginByMerchant: val.recommendOriginByMerchant == 1 ? true : false,
							isBargain: val.bargain == 1 ? true : false,
							inventorySetting,
							businessTimeDay: this.businessTimeDay,
							pmBusinessTimeDay: this.pmBusinessTimeDay,
							baseStock: this.baseSpecs && this.baseSpecs.length ? this.baseSpecs[0]
								.specsNum : '',
							baseUnitName: this.baseSpecs && this.baseSpecs.length ? this.baseSpecs[0]
								.unitName : '',
							stock: this.baseSpecs && this.baseSpecs.length ? this.baseSpecs[0]
								.stock : '',
							inPrice: this.baseSpecs && this.baseSpecs.length ? this.baseSpecs[0]
								.inPrice : '',
							baseSpecsLength: this.baseSpecs.length,
							saleStock: val.specsNum,
							saleUnitName: val.unitName,
							isShareStock: val.shareStock == 1 ? true : false,
						}
					})
				})
			},
			editFoundation(item) {
				this.$refs.base.init(item)
			},
			editServe(item) {
				this.$refs.specifications.init(item)
			},
			editIdea(item) {
				this.$refs.sale.init(item)
			},
			setUpStock(item) {
				item.type = 1
				item.stockType = 1
				this.$refs.inventory.init(item)
			},
			setUpBargain(item) {
				this.$refs.special.init(item)
			},
			changeBargain(item) {
				let that = this
				uni.showModal({
					content: '确认关闭特价?',
					icon: 'none',
					success(res) {
						if (res.confirm) {
							commodityMerchantSpecsCloseSpecialPrice(item.id).then(res => {
								if (res.code == 200) {
									uni.showToast({
										title: '关闭成功',
										icon: "none"
									})
									that.getList()
								}
							})

						}
					},
				})
			},
			deleteSpecs(item) {
				let that = this
				uni.showModal({
					content: '确认删除该规格?',
					icon: 'none',
					success(res) {
						if (res.confirm) {
							let api = this.commodityType == 2 ? commodityMerchantSpecsRemoveSpecsFive :
								commodityMerchantSpecsRemoveSpecsOne
							api(item.id).then(res => {
								if (res.code == 200) {
									uni.showToast({
										title: '删除成功',
										icon: "none"
									})
									that.getList()
								}
							})

						}
					},
				})
			},
			add(type) {
				this.$tab.navigateTo(
					'/pages/foundation/merchantproductsA/productspecifications?type=' + type + '&commodityType=' + this
					.commodityType +
					'&commodityName=' + this.commodityName + '&merchantName=' + this.merchantName +
					'&commodityMerchantId=' + this.commodityMerchantId
				);
			},
			stateClick(item) {
				this.$refs.state.init(item, false)
			}
		}
	}
</script>

<style lang="scss" scoped>
	.u-page {
		padding: 20rpx 30rpx;

		.pagebox {
			padding: 10rpx;

			.linbox {
				display: flex;
				justify-content: space-between;
				align-items: center;

				.bu-l {
					color: white;
					font-size: 26rpx;
					font-size: 500;
					padding: 15rpx 30rpx;
					background-color: #e52309;
					border-radius: 30rpx;
					margin-right: 20rpx;
					text-align: center;
				}
			}

			.box {
				margin: 20rpx 0;
				border-radius: 30rpx;
				background-color: #fff;
				box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.3);
				width: 100%;
				min-height: 200rpx;
				height: auto;
				padding: 25rpx 30rpx;

				.boxone {
					display: flex;

					.leftbox {
						width: 40%;
						height: 220rpx;

						image {
							width: 100%;
							height: 100%;
						}
					}

					.rightbox {
						padding: 10rpx 0;
						margin-left: 20rpx;
						display: flex;
						flex-direction: column;
						justify-content: space-between
					}
				}

				.boxtwo {
					display: flex;
					justify-content: space-between;
					align-items: center;

					.bu-l {
						color: white;
						font-size: 26rpx;
						font-size: 500;
						padding: 15rpx 30rpx;
						background-color: #e52309;
						border-radius: 30rpx;
						margin-right: 20rpx;
						text-align: center;
						margin-top: 10rpx;
					}
				}

				.textd {
					display: flex;
					justify-content: space-between;

					h3 {
						width: 50%;
					}
				}

				.bottbu {
					display: flex;
					flex-flow: row wrap;

					.bu-l {
						color: white;
						font-size: 26rpx;
						font-size: 500;
						padding: 15rpx 30rpx;
						background-color: #e52309;
						border-radius: 30rpx;
						margin-right: 20rpx;
						text-align: center;
						margin-top: 10rpx;
						min-width: 180rpx;
					}
				}
			}
		}
	}
</style>