<template>
	<view class="">
		<view class="top-bu">
			<u-button type="warning" text="配送订单信息查看" style="width: 45%;margin-top: 30rpx;" @click="but(1)"></u-button>
			<u-button type="warning" text="历史配送订单信息查看" style="width: 45%;margin-top: 30rpx;" @click="but(2)"></u-button>
		</view>
		<view class="top-bu">
			<u-button type="primary" text="取 货" style="width: 45%;margin-top: 30rpx;" @click="but(3)"></u-button>
			<u-button type="primary" text="到 货" style="width: 45%;margin-top: 30rpx;" @click="but(4)"></u-button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				latitude: ''
			}
		},
		onLoad(op) {
			// console.log('op', op);
			// this.merchantId = op.merchantId
			uni.getLocation({
				type: 'wgs84',
				highAccuracy: true,
				success: function(res) {
					console.log('res1254', res);
					this.latitude = res.latitude
					uni.showModal({
						title: this.latitude,
						icon: "none"
					})
				},
				fail: function(rev) {
					uni.showModal({
						title: rev.errMsg,
						icon: "none"
					})
				},
			})
			let self = this;
			var geolocation = new qq.maps.Geolocation("QWUBZ-HKOCJ-ZIUFP-XGUFA-PSGUE-43FLJ","地道h5");
			geolocation.getLocation((position) => {
				console.log(position, 'position0');
			}, (err) => {
				console.log(err, 'err');
			})
			// console.log(12333);

		},
		methods: {
			but(num) {
				this.$tab.navigateTo(
					'/pages/delivery/index?type=' + num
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