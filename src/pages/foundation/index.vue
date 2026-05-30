<template>
	<view class="order-container">
		<view class="grid-layout">
			<view 
				class="grid-item"
				v-for="item in filteredList"
				:key="item.id" 
				@click="handlePage(item)"
			>
				<view class="card">
					<view class="icon-container">
						<image 
							:src="item.image" 
							mode="aspectFit" 
							class="item-icon"
						/>
					</view>
					<text class="item-text">{{ item.text }}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			dataList: [
				{
					id: 1,
					image: "/static/images/Semi-finished product.png",
					text: "平台半成品",
					page: "/pages/orderProcessing/index",
					title: "平台",
				},
				{
					id: 2,
					image: "/static/images/Dishes.png",
					text: "平台商家菜品",
					page: "/pages/orderProcessing/index",
					title: "平台",
				},
				{
					id: 3,
					image: "/static/images/Product.png",
					text: "平台商家商品",
					page: "/pages/orderDelivery/index",
					title: "平台",
				},
				{
					id: 4,
					image: "/static/images/Semi-finished product.png",
					text: "商家半成品",
					page: "/pages/orderProcessing/index",
					title: "平台",
				},
				{
					id: 5,
					image: "/static/images/Dishes.png",
					text: "商家菜品",
					page: "/pages/orderProcessing/index",
					title: "平台",
				},
				{
					id: 6,
					image: "/static/images/Product.png",
					text: "商家商品",
					page: "/pages/orderProcessing/index",
					title: "平台",
				},
			],
			index: ''
		};
	},
	computed: {
		filteredList() {
			return this.dataList.filter(item => ![...((this.index != 10) ? [1, 2, 3] : [4, 5, 6])].includes(item.id));
		}
	},
	onLoad(op) {
		this.index = op.index
		uni.setNavigationBarTitle({
			title: this.index == 10 ? '基础数据' : '商户运维'
		});
	},
	methods: {
		handlePage(item) {
			let { id } = item
			console.log(id);
			if (id == 3 || id == 6) {
				this.$tab.navigateTo(
					'/pages/foundation/merchantproductsA/index?id=' + id
				);
			} else if (id == 1 || id == 4) {
				this.$tab.navigateTo(
					'/pages/semiproducts/index?id=' + id
				);
			} else if (id == 2 || id == 5) {
				this.$tab.navigateTo(
					'/pages/dish/index?id=' + id
				);
			}
		}
	}
}
</script>

<style lang="scss" scoped>
.order-container {
	padding: 30rpx 20rpx;
}

.grid-layout {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
}

.grid-item {
	width: 31%;
	margin-bottom: 20rpx;
}

.card {
	background-color: #fff;
	border-radius: 16rpx;
	box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
	padding: 20rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	height: 220rpx;
	transition: all 0.2s ease;
	
	&:hover {
		box-shadow: 0 8rpx 20rpx rgba(0, 0, 0, 0.12);
		transform: translateY(-2rpx);
	}
	
	&:active {
		box-shadow: 0 2rpx 6rpx rgba(0, 0, 0, 0.1);
		transform: translateY(1rpx);
	}
}

.icon-container {
	width: 120rpx;
	height: 120rpx;
	border-radius: 50%;
	background-color: #f5f7fa;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-bottom: 16rpx;
	overflow: hidden;
}

.item-icon {
	width: 80rpx;
	height: 80rpx;
}

.item-text {
	color: #333;
	font-size: 26rpx;
	text-align: center;
	word-break: break-all;
	line-height: 1.4;
}
</style>