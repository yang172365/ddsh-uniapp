<template>
	<view class="">

		<view class="top-bu">
			<u-button type="warning" text="订单信息查看(待处理)" style="width: 45%;margin-top: 30rpx;" @click="but(1)"></u-button>
			<u-button type="warning" text="历史订单信息查看" style="width: 45%;margin-top: 30rpx;" @click="but(2)"></u-button>
			<u-button type="warning" text="理货信息查看(待理货)" style="width: 45%;margin-top: 30rpx;" @click="but(3)"></u-button>
			<u-button type="warning" text="历史理货信息查看" style="width: 45%;margin-top: 30rpx;" @click="but(4)"></u-button>
			<u-button type="warning" text="待取货订单信息" style="width: 45%;margin-top: 30rpx;margin-left:14rpx"
				@click="but(5)"></u-button>
		</view>
		<view class="top-bu">
			<u-button type="primary" text="理货(当日)" style="width: 45%;margin-top: 30rpx;" @click="but(6)"></u-button>
			<u-button type="primary" text="发货(当日)" style="width: 45%;margin-top: 30rpx;" @click="but(7)"></u-button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				merchantId:''
			}
		},
		onLoad(op) {
			console.log('op',op);
			this.merchantId=op.merchantId
		},
		methods: {
			but(num) {
				this.$tab.navigateTo(
					'/pages/orderProcessingA/index?type=' + num +'&merchantId='+this.merchantId
				);
			}
		}
	}
</script>

<style lang="scss" scoped>
	.top-bu {
		padding: 60rpx 80rpx;
		display: flex;
		flex-flow: row wrap;
		justify-content: space-between;
	}
</style>