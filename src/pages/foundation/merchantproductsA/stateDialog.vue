<template>
	<view class="">
		<u-popup :show="tidyshow" @close="tidyclose" @open="tidyopen" mode="center" :round="20">
			<view class="tidybox" :style="{height:newflag?'35vh':''}">
				<view class="inp" v-if="newflag">
					是否入库:
					<u-switch v-model="queryupdate.isInStorage" asyncChange activeColor="#e52309" size="22"
						@change="InStorageChange"></u-switch>
				</view>
				<view class="inp"
					v-if="(newflag?queryupdate.inStorage==1 :true) && checkPermi(['bus:commodityMerchantSpecs:updateShelves'])">
					是否上架:
					<u-switch v-model="queryupdate.isShelves" asyncChange activeColor="#e52309" size="22"
						@change="isShelvesChange"></u-switch>
				</view>
				<view class="inp"
					v-if="queryupdate.shelves==1 && checkPermi(['bus:commodityMerchantSpecs:updateCirculation'])">
					是否流转:
					<u-switch v-model="queryupdate.isCirculation" asyncChange activeColor="#e52309" size="22"
						@change="isCirculationChange"></u-switch>
				</view>
				<view class="inp"
					v-if="queryupdate.circulation==2 && checkPermi(['bus:commodityMerchantSpecs:updateSaleElsewhere'])">
					是否外售:
					<u-switch v-model="queryupdate.isSaleElsewhere" asyncChange activeColor="#e52309" size="22"
						@change="isSaleElsewhereChange"></u-switch>
				</view>
			</view>

		</u-popup>

	</view>
</template>

<script>
	import {
		commodityMerchantSpecsUpdateShelves,
		commodityMerchantSpecsUpdateCirculation,
		commodityMerchantSpecsUpdateSaleElsewhere,
		editInStorageCommodityMerchant,
		editInStorageCommodityMerchantUser,
		editShelvesCommodityMerchant,
		editShelvesCommodityMerchantUser,
		editCirculationStatusCommodityMerchant,
		editCirculationStatusCommodityMerchantUser,
		editSaleElsewhereCommodityMerchant,
		editSaleElsewhereCommodityMerchantUser
	} from "@/api/system/bus"
	export default {
		data() {
			return {
				tidyshow: false,
				queryupdate: {},
				newflag: false,
				halfFlag: true
			}
		},
		methods: {
			init(row, newflag = false, halfFlag) {
				this.newflag = newflag
				this.halfFlag = halfFlag
				this.queryupdate = JSON.parse(JSON.stringify(row))
				console.log('this.queryupdate', this.queryupdate);
				this.tidyshow = true
			},
			tidyclose() {
				this.tidyshow = false
			},
			tidyopen() {
				this.tidyshow = true
			},
			isShelvesChange() {
				let that = this
				uni.showModal({
					content: !that.queryupdate.isShelves ? '确认上架' : '确认下架',
					icon: 'none',
					success(res) {
						if (res.confirm) {
							let api = !that.newflag ? commodityMerchantSpecsUpdateShelves : this.halfFlag ?
								editShelvesCommodityMerchant : editShelvesCommodityMerchantUser
							api({
								id: that.queryupdate.id,
								shelves: that.queryupdate.isShelves ? 0 : 1,
							}).then(res => {
								console.log(res);
								if (res.code == 200) {
									uni.showToast({
										title: !that.queryupdate.isShelves ? '上架成功' : '下架成功',
										icon: "none"
									})
									that.tidyshow = false
									that.$emit('successgetList')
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
			isCirculationChange() {
				let that = this
				uni.showModal({
					content: !that.queryupdate.isCirculation ? '确认流转' : '确认取消流转',
					icon: 'none',
					success(res) {
						if (res.confirm) {
							let api = !that.newflag ? commodityMerchantSpecsUpdateCirculation : this.halfFlag ?
								editCirculationStatusCommodityMerchant : editCirculationStatusCommodityMerchantUser
							api({
								id: that.queryupdate.id,
								circulation: that.queryupdate.isCirculation ? 1 : 2,
							}).then(res => {
								console.log(res);
								if (res.code == 200) {
									uni.showToast({
										title: that.queryupdate.isCirculation ? '取消流转成功' : '流转成功',
										icon: "none"
									})
									that.tidyshow = false
									that.$emit('successgetList')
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
			isSaleElsewhereChange() {
				let that = this
				uni.showModal({
					content: !that.queryupdate.isSaleElsewhere ? '确认外售' : '确认取消外售',
					icon: 'none',
					success(res) {
						if (res.confirm) {
							let api = !that.newflag ? commodityMerchantSpecsUpdateSaleElsewhere : this.halfFlag ?
								editSaleElsewhereCommodityMerchant : editSaleElsewhereCommodityMerchantUser
							api({
								id: that.queryupdate.id,
								saleElsewhere: that.queryupdate.isSaleElsewhere ? 0 : 1,
							}).then(res => {
								console.log(res);
								if (res.code == 200) {
									uni.showToast({
										title: !that.queryupdate.isSaleElsewhere ? '外售成功' :
											'取消外售成功',
										icon: "none"
									})
									that.tidyshow = false
									that.$emit('successgetList')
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
			InStorageChange() {
				let that = this
				uni.showModal({
					content: !that.queryupdate.isInStorage ? '确认入库' : '确认取消入库',
					icon: 'none',
					success(res) {
						if (res.confirm) {
							let eapi = this.halfFlag ? editInStorageCommodityMerchant :
								editInStorageCommodityMerchantUser
							eapi({
								id: that.queryupdate.id,
								saleElsewhere: that.queryupdate.isInStorage ? 0 : 1,
							}).then(res => {
								console.log(res);
								if (res.code == 200) {
									uni.showToast({
										title: !that.queryupdate.isInStorage ? '入库成功' : '取消入库成功',
										icon: "none"
									})
									that.tidyshow = false
									that.$emit('successgetList')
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
		}
	}
</script>

<style lang="scss" scoped>
	.tidybox {
		height: 30vh;
		width: 45vw;
		overflow-y: auto;
		padding: 40rpx 50rpx;

		.inp {
			margin-bottom: 30rpx;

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

		.action-btn {
			display: flex;
			justify-content: space-evenly;
		}
	}
</style>