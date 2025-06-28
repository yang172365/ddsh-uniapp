<template>
	<view class="order">
		<view class="item"
			v-for="item in dataList.filter(item => ![...((index != 10) ? [1, 2, 3] : [4, 5, 6])].includes(item.id))"
			:key="item.id" @click="handlePage(item)">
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
					{
						id: 4,
						image: "/static/profile.jpg",
						text: "商家半成品",
						page: "/pages/orderProcessing/index",
						title: "平台",
					},
					{
						id: 5,
						image: "/static/profile.jpg",
						text: "商家菜品",
						page: "/pages/orderProcessing/index",
						title: "平台",
					},
					{
						id: 6,
						image: "/static/profile.jpg",
						text: "商家商品",
						page: "/pages/orderProcessing/index",
						title: "平台",
					},
				],
				index: ''
			};
		},
		onLoad(op) {
			this.index = op.index
			uni.setNavigationBarTitle({
				title:this.index==10?'基础数据':'商户运维'
			});
		},
		methods: {
			handlePage(item) {
				let {
					id
				} = item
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
	.order {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 10rpx 30rpx;
		flex-flow: row wrap;

		.item {
			display: flex;
			flex-direction: column;
			align-items: center;
			width: 33%;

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