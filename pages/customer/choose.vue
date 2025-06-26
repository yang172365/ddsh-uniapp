<template>
	<view class="">
		<view class="top-bu">
			<u-button type="warning" text="入库订单信息" style="width: 45%;margin-top: 30rpx;" @click="but(1)"></u-button>
			<u-button type="warning" text="分拣订单信息" style="width: 45%;margin-top: 30rpx;" @click="but(2)"></u-button>
			<u-button type="warning" text="到店订单信息" style="width: 45%;margin-top: 30rpx;" @click="but(3)"></u-button>
			<u-button type="warning" text="送货到家信息" style="width: 45%;margin-top: 30rpx;" @click="but(4)"></u-button>
			<u-button type="warning" text="历史入库信息" style="width: 45%;margin-top: 30rpx;" @click="but(5)"></u-button>
			<u-button type="warning" text="历史分拣信息" style="width: 45%;margin-top: 30rpx;" @click="but(6)"></u-button>
			<u-button type="warning" text="历史到店订单" style="width: 45%;margin-top: 30rpx;" @click="but(7)"></u-button>
			<u-button type="warning" text="历史送货到家" style="width: 45%;margin-top: 30rpx;" @click="but(8)"></u-button>
			<u-button type="warning" text="入 库" style="width: 45%;margin-top: 30rpx;" @click="but(9)"></u-button>
			<u-button type="warning" text="分 拣" style="width: 45%;margin-top: 30rpx;" @click="but(10)"></u-button>
			<u-button type="warning" text="到店核销" style="width: 45%;margin-top: 30rpx;" @click="but(11)"></u-button>
			<u-button type="warning" text="送货到家" style="width: 45%;margin-top: 30rpx;" @click="but(12)"></u-button>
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
					'/pages/customer/index?type=' + num 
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