<template>
	<view class="index">
		<view class="index-content">
			<view class="grid-body">
				<uni-grid :column="4" :showBorder="false">
					<uni-grid-item
						v-if="checkPermi(['shddcllhdr','shddcllslh','shddlhxxck','shddfhdr','shddfhls','shddfhxxck','shddclqhddxx'])">
						<view class="grid-item-box" @click="handlePage(1)">
							<image src="/static/images/ddcl.png" mode=""></image>
							<text class="text">订单处理</text>
						</view>
					</uni-grid-item>
					<uni-grid-item v-if="checkPermi(['shddzzdh','shddzzfh','shddzzzzddxxck','shddzzlszzddxxck'])">
						<view class="grid-item-box" @click="handlePage(2)">
							<image src="/static/images/ddgl.png" mode=""></image>
							<text class="text">订单管理</text>
						</view>
					</uni-grid-item>
					<uni-grid-item v-if="checkPermi(['ddpsqh','ddpsdh','ddpsxsck','ddpslsxxck'])">
						<view class="grid-item-box" @click="handlePage(3)">
							<image src="/static/images/ddps.png" mode=""></image>
							<text class="text">订单配送</text>
						</view>
					</uni-grid-item>
					<uni-grid-item
						v-if="checkPermi(['khfwrk','khfwrkddxx','khfwlsrkxx','khfwddhx','khfwddddxx','khfwlsdddd','khfwshdj','khfwshdjxx','khfwlsshdj','khfwfj','khfwfjddxx','khfwlsfjxx'])">
						<view class="grid-item-box" @click="handlePage(4)">
							<image src="/static/images/khfw.png" mode=""></image>
							<text class="text">客户服务</text>
						</view>
					</uni-grid-item>
				</uni-grid>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				dataList: [{
						id: 1,
						image: "/static/profile.jpg",
						text: "订单处理",
						page: "/pages/orderProcessing/index",
						title: "商户",
					},
					{
						id: 2,
						image: "/static/profile.jpg",
						text: "订单管理",
						page: "/pages/orderProcessing/index",
						title: "商户",
					},
					{
						id: 3,
						image: "/static/profile.jpg",
						text: "订单配送",
						page: "/pages/orderDelivery/index",
						title: "商户",
					},
					{
						id: 4,
						image: "/static/profile.jpg",
						text: "客户服务",
						page: "/pages/orderProcessing/index",
						title: "商户",
					},
				],
			};
		},
		onLoad() {
		},
		methods: {
			handlePage(val) {
				this.valId = val
				if (this.valId == 1) {
					this.$tab.navigateTo(
						'/pages/orderProcessingA/choose'
					);
				} else if (this.valId == 3) {
					this.$tab.navigateTo(
						'/pages/delivery/choose'
					);
				} else if (this.valId == 2) {
					this.$tab.navigateTo(
						'/pages/transfer/choose'
					);
				} else if (this.valId == 4) {
					this.$tab.navigateTo(
						'/pages/customer/choose'
					);
				}
			},
		},
	};
</script>

<style lang="scss" scoped>
	.grid-item-box {
		flex: 1;
		/* #ifndef APP-NVUE */
		display: flex;
		/* #endif */
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 15px 0;

		image {
			width: 80rpx;
			height: 80rpx;
		}

		.text {
			text-align: center;
			font-size: 26rpx;
			margin-top: 10rpx;
		}
	}
</style>