<template>
	<view class="u-page">
		<h2 style="text-align: center; margin: 20rpx 0 15rpx; color: #333; font-weight: 600; font-size: 34rpx;">商品-规格管理</h2>
		<h2 style="text-align: center; margin: 0 0 25rpx; color: #666; font-size: 26rpx;">{{'【'+commodityName+'】' +merchantName}}</h2>
		<view class="pagebox">
			<!-- 基础规格标题栏 -->
			<view class="linbox">
				<h3>基础规格</h3>
				<view class="add-btn" @click="add(1)"
					v-if="!baseSpecs.length && checkPermi(['bus:commodityMerchantSpecs:addSpecsOne'])">
					新增规格
				</view>
			</view>
			
			<!-- 基础规格列表 -->
			<view class="box" v-for="(item,index) in baseSpecs" :key="item.id">
				<view class="boxone">
					<view class="leftbox">
						<image 
							:src="item.imgUrl[0] || '/static/default-img.png'" 
							mode="widthFix" 
							class="specs-img"
							:class="{'img-loading': !item.imgUrl[0]}"
						></image>
					</view>
					<view class="rightbox">
						<h3><span class="label">标签:</span>{{item.info1 || '无'}}</h3>
						<h3><span class="label">备注:</span>{{item.remark || '无'}}</h3>
						<h3><span class="label">规格名称:</span>{{item.specsName}}</h3>
					</view>
				</view>
				
				<view class="info-section" style="margin-top: 15rpx;">
					<view class="textd">
						<h3><span class="label">规格/单位:</span><span class="info-text">{{item.specsNum+'/'+item.unitName}}</span></h3>
						<h3><span class="label">成本价:</span><span class="price-text info-text">{{item.inPrice}}</span>元</h3>
					</view>
					<view class="textd">
						<h3><span class="label">VIP价:</span><span class="vip-price info-text">{{item.vipPrice}}</span>元</h3>
						<h3><span class="label">售价:</span><span class="sale-price info-text">{{item.price}}</span>元</h3>
					</view>
					<view class="single-info">
						<h3><span class="label">理货时长:</span><span class="info-text">{{item.tallyTime}}分</span></h3>
					</view>
				</view>
				
				<!-- 销售方式区域 -->
				<div class="section-divider"></div>
				<h4 class="section-title">销售方式</h4>
				<view class="info-section">
					<view class="textd">
						<h3><span class="sale-type-badge">{{item.saleType == 1?"常规":item.saleType == 2?'次日达':'预定'}}</span></h3>
						<h3 v-if="item.saleType == 1 && item.canSaleOne==1"><span class="label">延长天数:</span><span class="info-text">{{item.saleDaysOne}}</span></h3>
					</view>
					<view class="textd" v-if="item.saleType == 1">
						<h3><span class="label">库存:</span><span class="info-text">{{item.stockShow}}</span></h3>
						<h3><span class="label">已购未发货:</span><span class="info-text">{{item.stockBuyUnshipped}}</span></h3>
					</view>
					<view class="textd">
						<h3><span class="label">预售库存:</span><span class="info-text">{{item.stockPresale}}</span></h3>
						<h3><span class="label">已购:</span><span class="info-text">{{item.stockPresaleBuy}}</span></h3>
					</view>
					<view class="textd multi-line">
						<h3 v-if="item.saleType == 1 && item.inventorySetting.includes('2')">
							<span class="label">下单截止时间:</span><span class="info-text">{{item.orderOneEndTime}}</span>
						</h3>
						<h3 v-if="item.saleType==2"><span class="label">下单截止时间:</span><span class="info-text">{{item.orderTwoEndTime}}</span>
						</h3>
						<h3 v-if="item.saleType==3"><span class="label">下单截止时间:</span><span class="info-text">{{item.orderThreeEndTime}}</span>
						</h3>
						<h3 v-if="(item.saleType == 1 || item.saleType == 2) && item.inventorySetting.includes('2')">
							<span class="label">备货时长:</span><span class="info-text">{{item.stockTime}}</span>
						</h3>
						<h3 v-if="item.saleType == 3"><span class="label">备货天数:</span><span class="info-text">{{item.tallyDays}}</span></h3>
					</view>
				</view>
				
				<div class="section-divider"></div>
				<view class="bottbu">
					<view class="action-btn" @click="editFoundation(item)"
						v-if="checkPermi(['bus:commodityMerchantSpecs:updateBaseSpecs'])">
						基础信息
					</view>
					<view class="action-btn" @click="editServe(item)"
						v-if="checkPermi(['bus:commodityMerchantSpecs:updateSpecsInfo'])">
						规格信息
					</view>
					<view class="action-btn"
						v-if="item.shareStock != 1 && checkPermi(['bus:commodityMerchantSpecs:updateSpecsSaleType'])"
						@click="editIdea(item)">
						销售方式
					</view>
					<view class="action-btn"
						v-if="item.shareStock != 1 && checkPermi(['bus:commodityMerchantSpecs:updateStock'])"
						@click="setUpStock(item)">
						设置库存
					</view>
					<view class="action-btn" @click="setUpBargain(item)"
						v-if="checkPermi(['bus:commodityMerchantSpecs:updateSpecialPrice'])">
						设置特价
					</view>
					<view class="action-btn"
						v-if="item.bargain != 0 && checkPermi(['bus:commodityMerchantSpecs:closeSpecialPrice'])"
						@click="changeBargain(item)">
						关闭特价
					</view>
					<view class="action-btn" @click="deleteSpecs(item)"
						v-if="checkPermi(['bus:commodityMerchantSpecs:removeSpecsOne'])">
						删 除
					</view>
				</view>
			</view>
			
			<!-- 销售规格标题栏 -->
			<view class="linbox" style="margin-top: 25rpx;">
				<h3>销售规格</h3>
				<view class="add-btn" @click="add(2)" v-if="checkPermi(['bus:commodityMerchantSpecs:addSpecsOne'])">
					新增规格
				</view>
			</view>
			
			<!-- 销售规格列表 -->
			<view class="box" v-for="(item,index) in specsList" :key="item.id">
				<view class="boxone">
					<view class="leftbox">
						<image 
							:src="item.imgUrl[0] || '/static/default-img.png'" 
							mode="widthFix" 
							class="specs-img"
							:class="{'img-loading': !item.imgUrl[0]}"
						></image>
					</view>
					<view class="rightbox">
						<h3><span class="label">标签:</span>{{item.info1 || '无'}}</h3>
						<h3><span class="label">备注:</span>{{item.remark || '无'}}</h3>
						<h3><span class="label">规格名称:</span>{{item.specsName}}</h3>
					</view>
				</view>
				
				<view class="status-bar">
					<view class="status-badge">
						{{item.realyStatus | fliterrealyStatus}}
					</view>
					<text class="status-message" style="color:red;margin-left: 15rpx;">{{item.statusMessage}}</text>
					<view class="state-btn" @click="stateClick(item)">
						状态切换
					</view>
				</view>

				<view class="info-section" style="margin-top: 10rpx;">
					<view class="textd">
						<h3><span class="label">规格/单位:</span><span class="info-text">{{item.specsNum+'/'+item.unitName}}</span></h3>
						<h3><span class="label">成本价:</span><span class="price-text info-text">{{item.inPrice}}</span>元</h3>
					</view>
					<view class="textd">
						<h3><span class="label">VIP价:</span><span class="vip-price info-text">{{item.vipPrice}}</span>元</h3>
						<h3><span class="label">售价:</span><span class="sale-price info-text">{{item.price}}</span>元</h3>
					</view>
					<view class="single-info">
						<h3><span class="label">理货时长:</span><span class="info-text">{{item.tallyTime}}分</span></h3>
					</view>
				</view>
				
				<div class="section-divider"></div>
				<h4 class="section-title">销售方式</h4>
				<view class="info-section">
					<view class="textd">
						<h3><span class="sale-type-badge">{{item.saleType == 1?"常规":item.saleType == 2?'次日达':'预定'}}</span></h3>
						<h3 v-if="item.saleType == 1 && item.canSaleOne==1"><span class="label">延长天数:</span><span class="info-text">{{item.saleDaysOne}}</span></h3>
					</view>
					<view class="textd" v-if="item.saleType == 1">
						<h3><span class="label">库存:</span><span class="info-text">{{item.stockShow}}</span></h3>
						<h3><span class="label">已购未发货:</span><span class="info-text">{{item.stockBuyUnshipped}}</span></h3>
					</view>
					<view class="textd">
						<h3><span class="label">预售库存:</span><span class="info-text">{{item.stockPresale}}</span></h3>
						<h3><span class="label">已购:</span><span class="info-text">{{item.stockPresaleBuy}}</span></h3>
					</view>
					<view class="textd multi-line">
						<h3 v-if="item.saleType == 1 && item.inventorySetting.includes('2')">
							<span class="label">下单截止时间:</span><span class="info-text">{{item.orderOneEndTime}}</span>
						</h3>
						<h3 v-if="item.saleType==2"><span class="label">下单截止时间:</span><span class="info-text">{{item.orderTwoEndTime}}</span>
						</h3>
						<h3 v-if="item.saleType==3"><span class="label">下单截止时间:</span><span class="info-text">{{item.orderThreeEndTime}}</span>
						</h3>
						<h3 v-if="(item.saleType == 1 || item.saleType == 2) && item.inventorySetting.includes('2')">
							<span class="label">备货时长:</span><span class="info-text">{{item.stockTime}}</span>
						</h3>
						<h3 v-if="item.saleType == 3"><span class="label">备货天数:</span><span class="info-text">{{item.tallyDays}}</span></h3>
					</view>
				</view>
				
				<div class="section-divider"></div>
				<view class="bottbu">
					<view class="action-btn" @click="editFoundation(item)"
						v-if="checkPermi(['bus:commodityMerchantSpecs:updateBaseSpecs'])">
						基础信息
					</view>
					<view class="action-btn" @click="editServe(item)"
						v-if="checkPermi(['bus:commodityMerchantSpecs:updateSpecsInfo'])">
						规格信息
					</view>
					<view class="action-btn"
						v-if="item.shareStock != 1 && checkPermi(['bus:commodityMerchantSpecs:updateSpecsSaleType'])"
						@click="editIdea(item)">
						销售方式
					</view>
					<view class="action-btn"
						v-if="item.shareStock != 1 && checkPermi(['bus:commodityMerchantSpecs:updateStock'])"
						@click="setUpStock(item)">
						设置库存
					</view>
					<view class="action-btn" @click="setUpBargain(item)"
						v-if="checkPermi(['bus:commodityMerchantSpecs:updateSpecialPrice'])">
						设置特价
					</view>
					<view class="action-btn"
						v-if="item.bargain != 0 && checkPermi(['bus:commodityMerchantSpecs:closeSpecialPrice'])"
						@click="changeBargain(item)">
						关闭特价
					</view>
					<view class="action-btn" @click="deleteSpecs(item)"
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
		padding: 15rpx 20rpx;
		background-color: #f8f9fa;

		.pagebox {
			padding: 5rpx;

			/* 标题栏样式 */
			.linbox {
				display: flex;
				justify-content: space-between;
				align-items: center;
				background-color: #fff;
				padding: 15rpx 20rpx;
				border-radius: 12rpx;
				margin-bottom: 15rpx;
				box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);

				h3 {
					color: #333;
					font-size: 30rpx;
					font-weight: 600;
					margin: 0;
				}
			}

			/* 新增规格按钮 - 保持原有样式 */
			.add-btn {
				color: white;
				font-size: 24rpx;
				font-weight: 500;
				padding: 12rpx 25rpx;
				background-color: #ff8428;
				border-radius: 25rpx;
				margin-right: 15rpx;
				text-align: center;
			}

			/* 卡片样式 */
			.box {
				margin: 15rpx 0;
				border-radius: 15rpx;
				background-color: #fff;
				box-shadow: 0 3rpx 12rpx rgba(0, 0, 0, 0.06);
				width: 100%;
				min-height: 150rpx;
				height: auto;
				padding: 25rpx;

				/* 图片区域 */
				.boxone {
					display: flex;
					align-items: center;

					.leftbox {
						width: 30%;
						height: 180rpx;
						border-radius: 12rpx;
						overflow: hidden;
						background-color: #f5f5f5;

						.specs-img {
							width: 100%;
							height: 100%;
							object-fit: cover;
						}

						.img-loading {
							position: relative;
							&:before {
								content: '加载中...';
								position: absolute;
								top: 50%;
								left: 50%;
								transform: translate(-50%, -50%);
								color: #999;
								font-size: 22rpx;
							}
						}
					}

					.rightbox {
						padding: 5rpx 0;
						margin-left: 20rpx;
						display: flex;
						flex-direction: column;
						justify-content: space-between;
						flex: 1;
					}
				}

				/* 状态栏样式 */
				.status-bar {
					display: flex;
					justify-content: space-between;
					align-items: center;
					margin-top: 15rpx;
					padding: 10rpx 0;
					border-radius: 8rpx;

					.status-badge {
						background-color: #f0f7ff;
						color: #409eff;
						padding: 6rpx 15rpx;
						border-radius: 20rpx;
						font-size: 24rpx;
						font-weight: 500;
						min-width: 100rpx;
						text-align: center;
					}

					.status-message {
						font-size: 24rpx;
						flex: 1;
						margin-left: 15rpx;
					}

					/* 状态切换按钮 - 保持原有样式 */
					.state-btn {
						color: white;
						font-size: 24rpx;
						font-weight: 500;
						padding: 12rpx 25rpx;
						background-color: #ff8428;
						border-radius: 25rpx;
						text-align: center;
					}
				}

				/* 信息区域样式 */
				.info-section {
					padding: 10rpx 0;
				}

				.textd {
					display: flex;
					justify-content: space-between;
					margin-bottom: 10rpx;

					h3 {
						width: 48%;
						font-size: 26rpx;
						color: #666;
						line-height: 1.5;
						margin: 0;
					}
				}

				/* 单行信息样式 */
				.single-info {
					margin-bottom: 10rpx;

					h3 {
						font-size: 26rpx;
						color: #666;
						line-height: 1.5;
						margin: 0;
					}
				}

				/* 多行动态信息样式 */
				.multi-line {
					flex-wrap: wrap;
					
					h3 {
						width: 100%;
						margin-bottom: 8rpx;
					}
				}

				/* 区块标题样式 */
				.section-title {
					color: #333;
					font-size: 28rpx;
					font-weight: 600;
					margin: 20rpx 0 15rpx;
					display: flex;
					align-items: center;

					&:before {
						content: '';
						display: inline-block;
						width: 6rpx;
						height: 24rpx;
						background-color: #ff8428;
						border-radius: 3rpx;
						margin-right: 10rpx;
					}
				}

				/* 区块分隔线 */
				.section-divider {
					height: 1rpx;
					background-color: #f2f3f5;
					margin: 15rpx 0;
				}

				/* 操作按钮区域 - 保持原有边距 */
				.bottbu {
					display: flex;
					flex-flow: row wrap;
					gap: 15rpx;  /* 恢复按钮间距为15rpx */
					margin-top: 15rpx;
					margin-left: 20rpx;

					/* 其他操作按钮样式 */
					.action-btn {
						color: white;
						font-size: 24rpx;
						font-weight: 500;
						padding: 12rpx 25rpx;
						background-color: #ff8428;
						border-radius: 25rpx;
						text-align: center;
						min-width: 180rpx;  /* 恢复按钮宽度为180rpx */
						
						&:active {
							background-color: #e87618;
						}
					}
				}
			}
		}
	}

	/* 通用文字样式 */
	h3 {
		color: #333;
		font-size: 28rpx;
		margin: 8rpx 0;
	}

	/* 标签样式 */
	.label {
		color: #ff7f00;
		font-weight: 500;
		margin-right: 8rpx;
	}

	/* 价格样式区分 */
	.price-text {
		color: #666;
	}

	.vip-price {
		color: #52c41a;
		font-weight: 600;
	}

	.sale-price {
		color: #f5222d;
		font-weight: 600;
	}

	/* 销售类型标签 */
	.sale-type-badge {
		display: inline-block;
		padding: 5rpx 14rpx;
		border-radius: 16rpx;
		font-weight: 500;
		font-size: 24rpx;
		
		&:nth-of-type(1) {
			background-color: #fff7e6;
			color: #fa8c16;
		}
		
		&:nth-of-type(2) {
			background-color: #f6ffed;
			color: #52c41a;
		}
		
		&:nth-of-type(3) {
			background-color: #e6f7ff;
			color: #1890ff;
		}
	}

	/* 信息文本样式 */
	.info-text {
		font-size: 30rpx;
	}
</style>