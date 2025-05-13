<template>
	<view class="u-page">
		<view class="probox">
			<view class="pimg">
				<image :src="shCommodityMerchantSpecs.listImg && shCommodityMerchantSpecs.listImg[0]" />
			</view>
			<h3>商品基础信息</h3>
			<view class="pcontent">
				<view class="ptitle">
					商品名称:{{commodityName}}
				</view>
				<view class="ptitle">
					规格类型:{{type==1?'基础规格':'销售规格'}}
				</view>
				<view class="ptitle">
					规格名称:{{shCommodityMerchantSpecs.specsName}}
				</view>
				<view class="ptitle">
					备注:{{shCommodityMerchantSpecs.remark}}
				</view>
				<view class="ptitle">
					标签:{{shCommodityMerchantSpecs.info1}}
				</view>
			</view>
			<h3>商品规格信息</h3>
			<view class="pcontent">
				<view class="ptitle">
					是否流转:{{shCommodityMerchantSpecs.circulation==1?'不可流转':'可流转'}}
				</view>
				<view class="ptitle">
					是否外售:{{shCommodityMerchantSpecs.saleElsewhere==0?'不允许':'允许'}}
				</view>
				<view class="ptitle">
					是否共享库存:{{shCommodityMerchantSpecs.shareStock==1?'是':'否'}}
				</view>
				<view class="ptitle">

				</view>
				<view class="pcontent" v-if="shCommodityMerchantSpecs.shareStock==1">
					<view class="ptitle">
						基础规格:{{shareForm.baseStock}}
					</view>
					<view class="ptitle">
						基础单位:{{shareForm.baseUnitName}}
					</view>
					<view class="ptitle">
						基础比值:{{shareForm.baseNum}}
					</view>
					<view class="ptitle">
						销售规格:{{shareForm.saleStock}}
					</view>
					<view class="ptitle">
						销售单位:{{shareForm.saleUnitName}}
					</view>
					<view class="ptitle">
						销售比值:{{shareForm.multipleNum}}
					</view>
					<view class="ptitle">
						库存:{{shareForm.stockShow}}
					</view>
					<view class="ptitle">
						进货价格:{{shareForm.inPriceShow}}元
					</view>
				</view>
				<view class="ptitle">
					规格:{{shCommodityMerchantSpecs.specsNum}}
				</view>
				<view class="ptitle">
					单位:{{shCommodityMerchantSpecs.unitName}}
				</view>
				<view class="ptitle">
					理货时长(分):{{shCommodityMerchantSpecs.tallyTime}}
				</view>
				<view class="ptitle" v-if="!shCommodityMerchantSpecs.isShareStock">
					进货价格:{{shCommodityMerchantSpecs.tallyTime}}
				</view>
				<view class="ptitle" v-if="!shCommodityMerchantSpecs.isShareStock">
					零售加价比例:{{shCommodityMerchantSpecs.retailRate}}
				</view>
				<view class="ptitle" v-if="!shCommodityMerchantSpecs.isShareStock">
					vip加价比例:{{shCommodityMerchantSpecs.vipRate}}
				</view>
				<view class="ptitle">
					零售价(元):{{shCommodityMerchantSpecs.price}}
				</view>
				<view class="ptitle">
					VIP价格(元):{{shCommodityMerchantSpecs.vipPrice}}
				</view>
				<view class="ptitle">
					是否开启步长:{{shCommodityMerchantSpecs.isStepStatus?'是':'否'}}
				</view>
				<view class="pcontent" v-if="shCommodityMerchantSpecs.isStepStatus">
					<view class="ptitle">
						是否开启步长:{{shCommodityMerchantSpecs.stepNum}}
					</view>
				</view>
				<view class="ptitle">
					是否开启特价:{{shCommodityMerchantSpecs.isBargain?'是':'否'}}
				</view>
				<view class="pcontent" v-if="shCommodityMerchantSpecs.isBargain">
					<view class="ptitle">
						限购库存:{{shCommodityMerchantSpecs.bargainMaxSales}}
					</view>
					<view class="ptitle">
						每人限购:{{shCommodityMerchantSpecs.bargainSales}}
					</view>
					<view class="ptitle">
						特价(元):{{shCommodityMerchantSpecs.bargainPrice}}
					</view>
					<view class="ptitle">
						VIP特价(元):{{shCommodityMerchantSpecs.bargainVipPrice}}
					</view>
					<view class="ptitle">
						特价时间:{{shCommodityMerchantSpecs.specialOffer}}
					</view>
				</view>

			</view>
			<h3 v-if="!shCommodityMerchantSpecs.isShareStock">商品销售方式</h3>
			<view class="pcontent" v-if="!shCommodityMerchantSpecs.isShareStock">
				<view class="ptitle">
					上午营业时间:{{commodityName}}
				</view>
				<view class="ptitle">
					下午营业时间:{{type==1?'基础规格':'销售规格'}}
				</view>
				<view class="ptitle">
					销售方式:{{shCommodityMerchantSpecs.saleType==1?'常规':shCommodityMerchantSpecs.saleType==2?'次日达':'预定'}}
				</view>
				<view class="ptitle" v-if="shCommodityMerchantSpecs.saleType == 1">
					是否延长销售日期:{{shCommodityMerchantSpecs.canSaleOne==1?'可延长':'不可延长'}}
				</view>
				<view class="ptitle" v-if="shCommodityMerchantSpecs.saleType == 2">
					是否延长销售日期:{{shCommodityMerchantSpecs.canSaleTwo}}
				</view>
				<view class="ptitle"
					v-if="shCommodityMerchantSpecs.saleType == 1 && shCommodityMerchantSpecs.canSaleOne==1">
					延长天数(天):{{shCommodityMerchantSpecs.saleDaysOne}}
				</view>
				<view class="ptitle"
					v-if="shCommodityMerchantSpecs.saleType == 2 && shCommodityMerchantSpecs.canSaleOne==1">
					延长天数(天):{{shCommodityMerchantSpecs.saleDaysTwo}}
				</view>
				<view class="ptitle" v-if="shCommodityMerchantSpecs.saleType <4">
					库存设置 {{ shCommodityMerchantSpecs.specsNum }}{{ shCommodityMerchantSpecs.unitName }}
					{{shCommodityMerchantSpecs.saleType == 1?'库存':'预售库存'}}
				</view>
				<view class="ptitle"
					v-if="shCommodityMerchantSpecs.saleType <=2 && shCommodityMerchantSpecs.inventorySetting.includes('1')">
					库存数量:{{shCommodityMerchantSpecs.stock}}
				</view>
				<view class="ptitle"
					v-if="shCommodityMerchantSpecs.saleType <=2 && shCommodityMerchantSpecs.inventorySetting.includes('2')">
					预售库存数量:{{shCommodityMerchantSpecs.stockPresale}}
				</view>
				<view class="ptitle"
					v-if="shCommodityMerchantSpecs.saleType ==1 && shCommodityMerchantSpecs.inventorySetting.includes('2')">
					截止时间:{{shCommodityMerchantSpecs.orderOneEndTime}}
				</view>
				<view class="ptitle" v-if="shCommodityMerchantSpecs.saleType ==2">
					截止时间:{{shCommodityMerchantSpecs.orderTwoEndTime}}
				</view>
				<view class="ptitle"
					v-if="shCommodityMerchantSpecs.saleType <=2 && shCommodityMerchantSpecs.inventorySetting.includes('2')">
					备货时长(分钟):{{shCommodityMerchantSpecs.stockTime}}
				</view>
				<view class="ptitle" v-if="shCommodityMerchantSpecs.saleType ==3">
					预售库存数量:{{shCommodityMerchantSpecs.stockPresale}}
				</view>
				<view class="ptitle" v-if="shCommodityMerchantSpecs.saleType ==3">
					截止时间:{{shCommodityMerchantSpecs.orderThreeEndTime}}
				</view>
				<view class="ptitle" v-if="shCommodityMerchantSpecs.saleType ==3">
					备货天数(天):{{shCommodityMerchantSpecs.tallyDays}}
				</view>
				<view class="ptitle" v-if="shCommodityMerchantSpecs.saleType ==3">
					活动时间:{{shCommodityMerchantSpecs.activityTime}}
				</view>
				<view class="ptitle" v-if="shCommodityMerchantSpecs.saleType ==3">
					预定方式:{{shCommodityMerchantSpecs.dueOrderType==1?'提前几天下单':'具体日期后'}}
				</view>
				<view class="ptitle"
					v-if="shCommodityMerchantSpecs.saleType ==3 && shCommodityMerchantSpecs.dueOrderType==1">
					提前天数(天):{{shCommodityMerchantSpecs.dueOrderBeforeDays}}
				</view>
				<view class="ptitle"
					v-if="shCommodityMerchantSpecs.saleType ==3 && shCommodityMerchantSpecs.dueOrderType==2">
					具体日期:{{shCommodityMerchantSpecs.dueOrderDay}}
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		commodityMerchantSpecsGetInfoBySpecsId,
	} from "@/api/system/bus"

	export default {
		data() {
			return {
				shCommodityMerchantSpecs: {},
				commodityName: '',
				type: '',
				shareForm: {
					baseStock: null,
					baseUnitName: null,
					baseNum: null,
					saleStock: null,
					saleUnitName: null,
					multipleNum: null,
					stockShow: null,
					inPriceShow: null
				},
				info: {}
			}
		},
		onLoad(options) {
			this.commodityName = options.commodityName
			this.type = options.type
			commodityMerchantSpecsGetInfoBySpecsId(options.id).then(res => {
				if (res.code == 200) {
					let {
						shCommodityMerchantSpecs
					} = res.data
					shCommodityMerchantSpecs.listImg = JSON.parse(shCommodityMerchantSpecs.thumbnail).map(
						itema => {
							return 'https://paysz.hzqiyun.com/prod-api' + itema
						})
					shCommodityMerchantSpecs.isShareStock = res.data.shCommodityMerchantSpecs.shareStock == 1 ?
						true : false
					shCommodityMerchantSpecs.isStepStatus = res.data.shCommodityMerchantSpecs.stepStatus == 1 ?
						true : false
					shCommodityMerchantSpecs.isBargain = res.data.bargain ? true : false
					shCommodityMerchantSpecs.inventorySetting = shCommodityMerchantSpecs.saleType == 1 ?
						shCommodityMerchantSpecs.stockPresaleState == 1 ? ['1', '2'] : ['1'] : ['2']

					this.shCommodityMerchantSpecs = shCommodityMerchantSpecs
					if (res.data.shareStock == 1) {
						this.shareForm.baseStock = res.data.baseSpecs.specsNum
						this.shareForm.baseUnitName = res.data.baseSpecs.unitName
						this.shareForm.baseNum = res.data.shCommodityMerchantSpecs.baseNum
						this.shareForm.saleStock = res.data.shCommodityMerchantSpecs.specsNum
						this.shareForm.saleUnitName = res.data.shCommodityMerchantSpecs.unitName
						this.shareForm.multipleNum = res.data.shCommodityMerchantSpecs.multipleNum
						this.shareForm.stockShow = res.data.shCommodityMerchantSpecs.stockShow
						this.shareForm.inPriceShow = res.data.shCommodityMerchantSpecs.inPriceShow
					}
					console.log('res', res);
				}
			})
		}
	}
</script>

<style lang="scss" scoped>
	.u-page {
		padding: 10px 20px;

		.probox {
			height: auto;
			box-sizing: border-box;
			border: 1px solid black;
			border-radius: 16px;
			padding: 5px 10px;
			margin-bottom: 10px;
			margin-top: 10px;

			.pimg {
				image {
					width: 100%;
					height: 180px;
					border-radius: 16px;
				}
			}

			.pcontent {
				padding: 10px 20px;
				display: flex;
				flex-flow: row wrap;
				justify-content: space-between;

				.ptitle {
					width: 45%;
				}
			}
		}
	}
</style>