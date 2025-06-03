<template>
	<view class="u-page">
		<baseDialogVue ref="base" @next="nextbase" v-show="baseShow" />
		<specificationsDialogVue ref="specifications" @next="nextspec" @back="backspec" v-show="specShow" />
		<saleDialogVue ref="sale" @next="nextsale" @back="backsale" v-show="saleShow" />
	</view>
</template>

<script>
	import {
		commodityMerchantSpecsSpecsInitOne,
		commodityMerchantSpecsAddSpecsOne,
		commodityMerchantSpecsAddSpecsFive
	} from "@/api/system/bus"
	import config from '@/config'
	import baseDialogVue from "./baseDialog.vue"
	import specificationsDialogVue from "./specificationsDialog.vue"
	import saleDialogVue from "./saleDialog.vue"
	export default {
		data() {
			return {
				detail: {},
				listImg: [],
				ruleForm: {},
				baseShow: false,
				specShow: false,
				saleShow: false,
				baseValue: {},
				speciaValue: {},
				saleValue: {},
				commodityType: ''
			}
		},
		components: {
			baseDialogVue,
			specificationsDialogVue,
			saleDialogVue
		},
		onLoad(options) {
			this.commodityType = options.commodityType
			this.commodityMerchantId = options.commodityMerchantId
			commodityMerchantSpecsSpecsInitOne(options.commodityMerchantId).then(res => {
				if (res.code == 200) {
					this.detail = res.data
					if (this.detail.thumbnail) {
						this.listImg = JSON.parse(this.detail.thumbnail).map(item => {
							return {
								url: config.baseUrl + item,
								fileName: item
							}
						})
					}
					this.ruleForm.shelves = res.data.shelves
					this.ruleForm.isShelves = this.ruleForm.shelves ? true : false
					this.ruleForm.saleElsewhere = res.data.saleElsewhere
					this.ruleForm.isSaleElsewhere = res.data.saleElsewhere == 0 ? false : true
					this.ruleForm.circulation = res.data.circulation
					this.ruleForm.isCirculation = res.data.circulation == 2 ? true : false
					this.ruleForm.retailRate = res.data.retailRate
					this.ruleForm.vipRate = res.data.vipRate
					this.ruleForm.tallyTime = res.data.tallyTime
					this.ruleForm.inPrice = res.data.shCommodityMerchantSpecs && res.data.shCommodityMerchantSpecs
						.inPrice

					this.ruleForm.bargainPrice = res.data.shCommodityMerchantSpecs && res.data
						.shCommodityMerchantSpecs.bargainPrice
					this.ruleForm.bargainVipPrice = res.data.shCommodityMerchantSpecs && res.data
						.shCommodityMerchantSpecs.bargainVipPrice

					this.ruleForm.baseStock = res.data.shCommodityMerchantSpecs && res.data
						.shCommodityMerchantSpecs.specsNum
					this.ruleForm.baseUnitName = res.data.shCommodityMerchantSpecs && res.data
						.shCommodityMerchantSpecs.unitName
					this.ruleForm.price = res.data.shCommodityMerchantSpecs && res.data
						.shCommodityMerchantSpecs.price
					this.ruleForm.vipPrice = res.data.shCommodityMerchantSpecs && res.data
						.shCommodityMerchantSpecs.vipPrice
					this.ruleForm.multipleNum = res.data.shCommodityMerchantSpecs && res.data
						.shCommodityMerchantSpecs.multipleNum
					this.ruleForm.baseNum = res.data.shCommodityMerchantSpecs && res.data
						.shCommodityMerchantSpecs.baseNum
					this.ruleForm.stock = res.data.shCommodityMerchantSpecs && res.data
						.shCommodityMerchantSpecs.stock
					this.ruleForm.canSaleOne = 2
					if (options.type == 2) {
						this.ruleForm.specsType = 2
					} else {
						this.ruleForm.specsType = 1
					}
					this.ruleForm.businessTimeDay = res.data.businessTimeDay
					this.ruleForm.pmBusinessTimeDay = res.data.pmBusinessTimeDay
					this.ruleForm.inventoryNum = 0
					this.ruleForm.stockPresaleState = res.data.stockPresaleState
					this.ruleForm.inventorySetting = this.ruleForm.saleType == 1 ? res.data.stockPresaleState ==
						1 ? ['1', '2'] : ['1'] : ['2']
					if (res.data.thumbnail) {
						this.ruleForm.thumbnail = res.data.thumbnail
						this.ruleForm.imgUrl = JSON.parse(res.data.thumbnail).map(item => {
							return config.baseUrl + item
						})
					}
					this.ruleForm.remarkList = []
					this.$refs.base.init(this.ruleForm, true)
					this.baseShow = true
				}
			})
		},
		methods: {
			nextbase(value) {
				console.log('baseValue', value);
				this.baseValue = value
				this.baseShow = false
				this.$refs.specifications.init(this.ruleForm, true)
				this.specShow = true
			},
			nextspec(value) {
				console.log('speciaValue', value);
				this.speciaValue = value
				this.specShow = false
				this.$refs.sale.init(this.ruleForm, true)
				this.saleShow = true
			},
			backspec() {
				this.specShow = false
				this.baseShow = true
			},
			nextsale(value) {
				console.log('speciaValue', value);
				this.saleValue = value
				let ruleForm = {
					...this.baseValue,
					...this.speciaValue,
					...this.saleValue,
				}
				console.log(1123, ruleForm);
				ruleForm.bargain = ruleForm.isBargain ? 1 : 0
				ruleForm.shareStock = ruleForm.isShareStock ? 1 : 2
				ruleForm.stepStatus = ruleForm.isStepStatus ? 1 : 2
				ruleForm.stockState = ruleForm.saleType === 1 ? ruleForm.inventorySetting.includes('1') ? 1 : 2 : 1,
					ruleForm.stockPresaleState = ruleForm.saleType === 1 ? ruleForm.inventorySetting.includes('2') ? 1 :
					2 : 1
				ruleForm.commodityMerchantId = this.commodityMerchantId
				if (this.commodityType == 2) {
					commodityMerchantSpecsAddSpecsFive(ruleForm).then(res => {
						// this.$message({
						// 	type: 'success',
						// 	message: '新增规格成功'
						// })
						uni.showToast({
							title: '新增规格成功',
							icon: "none"
						})
						uni.navigateBack({
						  delta: 1
						});
					})
				} else {
					commodityMerchantSpecsAddSpecsOne(ruleForm).then(res => {
						// uni.showToast({
						// 	title: '新增规格成功',
						// 	icon: "none"
						// })
						uni.showToast({
							title: '新增规格成功',
							icon: "none"
						})
						uni.navigateBack({
						  delta: 1
						});
					})
				}
			},
			backsale() {
				this.saleShow = false
				this.specShow = true
			},
		}
	}
</script>

<style lang="scss" scoped>
	.u-page {
		padding: 10px 20px;


	}
</style>