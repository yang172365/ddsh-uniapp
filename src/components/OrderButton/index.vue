<template>
	<view class="order-button">
		<view class="btn">
			<button v-for="item in data" :key="item.id" @click="handleItem(item)">{{ item.name }}</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				data: [],
				itemValue: {}
			};
		},
		props: ['orderButton'],
		mounted: function() {
			// console.log(this.orderButton, 'ss');
			if (this.orderButton && this.orderButton.length > 0) {
				this.data = this.orderButton
			} else if (this.orderButton.buttonList && this.orderButton.buttonList.length > 0) {
				this.itemValue = this.orderButton
				this.data = this.orderButton.buttonList
			}
		},
		methods: {
			handleItem(val) {
				let data = {
					...val,
					upId: this.itemValue.id,
				}
				val.handle(data)
			},
		}
	};
</script>

<style lang="scss" scoped>
	.order-button {
		width: 100%;
		padding: 10rpx 20rpx;
		
		.btn {
			display: flex;
			align-items: center;
			
			button {
				height: 60rpx;
				line-height: 40rpx;
				padding: 10rpx 20rpx;
				font-size: 28rpx;
				border: 1px solid #000;
				border-radius: 10rpx;
				background: none;
				margin: 0 30rpx 0 0;
			}
		}
	}
</style>