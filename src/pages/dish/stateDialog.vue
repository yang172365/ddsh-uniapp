<template>
	<view class="">
		<u-popup :show="tidyshow" @close="tidyclose" @open="tidyopen" mode="center" :round="20">
			<view class="tidybox">
				<view class="inp">
					是否入库:
					<u-switch v-model="queryupdate.isInStorage" style="margin-top: 10rpx;" asyncChange
						activeColor="#e52309" size="22" @change="isShelvesChange"></u-switch>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		semiFinishedEditInStorage,
		foodMerchantUserEditInStorage
	} from "@/api/system/bus"
	export default {
		data() {
			return {
				tidyshow: false,
				queryupdate: {},
				halfFlag: true
			}
		},
		methods: {
			init(row, halfFlag) {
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
					content: !that.queryupdate.isInStorage ? '确认入库' : '确认出库',
					icon: 'none',
					success(res) {
						if (res.confirm) {
							let sapi = this.halfFlag ? semiFinishedEditInStorage :
								foodMerchantUserEditInStorage
							sapi({
								id: that.queryupdate.id,
								shelves: that.queryupdate.isInStorage ? 0 : 1,
							}).then(res => {
								console.log(res);
								if (res.code == 200) {
									uni.showToast({
										title: !that.queryupdate.isInStorage ? '入库成功' : '下架出库',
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
		height: 13vh;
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