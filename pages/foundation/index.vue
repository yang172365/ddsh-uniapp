<template>
	<view class="order">
		<view class="item" v-for="item in dataList" :key="item.id" @click="handlePage(item)">
			<image :src="item.image" class="cu-avatar xl" mode="widthFix" />
			<text>{{ item.text }}</text>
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
						text: "平台半成品",
						page: "/pages/orderProcessing/index",
						title: "平台",
					},
					{
						id: 2,
						image: "/static/profile.jpg",
						text: "平台商家菜品",
						page: "/pages/orderProcessing/index",
						title: "平台",
					},
					{
						id: 3,
						image: "/static/profile.jpg",
						text: "平台商家商品",
						page: "/pages/orderDelivery/index",
						title: "平台",
					},
				],
			};
		},
		methods: {
			handlePage(item) {
				let {
					id
				} = item
				console.log(id);
				if (id == 3) {
					this.$tab.navigateTo(
						'/pages/foundation/merchantproductsA/index'
					);
				} else {
					this.$modal.showToast('模块建设中~')
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.order {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 10rpx 30rpx;

		.item {
			display: flex;
			flex-direction: column;
			align-items: center;

			image {
				width: 130rpx;
			}

			text {
				width: 118rpx;
				border: 1px solid #000;
				padding: 6rpx;
			}
		}
	}
</style>