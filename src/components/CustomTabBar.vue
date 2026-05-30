<template>
	<view class="tab-bar">
		<view v-for="(item, index) in list" :key="index" class="tab-item" :class="{ active: current === index }"
			@click="switchTab(index)">
			<image :src="current === index ? item.selectedIconPath : item.iconPath" />
			<view>{{ item.text }}</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				list: [{
						"pagePath": "/pages/index",
						"iconPath": "/static/images/tabbar/home.png",
						"selectedIconPath": "/static/images/tabbar/home_.png",
						"text": "经营数据"
					},
					{
						"pagePath": "/pages/work/index",
						"iconPath": "/static/images/tabbar/work.png",
						"selectedIconPath": "/static/images/tabbar/work_.png",
						"text": "工作台"
					},
					{
						"pagePath": "/pages/mine/index",
						"iconPath": "/static/images/tabbar/mine.png",
						"selectedIconPath": "/static/images/tabbar/mine_.png",
						"text": "我的"
					}
				]
			};
		},
		props: {
			current: {
				type: Number,
				default: 1
			},
		},
		methods: {
			switchTab(index) {
				const url = this.list[index].pagePath;
				uni.switchTab({
					url
				});
				this.selected = index;
			}
		}
	};
</script>

<style>
	.tab-bar {
		display: flex;
		position: fixed;
		bottom: 0;
		width: 100%;
		height: 75px;
		background: white;
		border-top: 1px solid #eee;
	}

	.tab-item {
		flex: 1;
		text-align: center;
		padding: 25rpx 0;
		/* display: flex; */
		font-size: 15px;

		image {
			width: 50rpx;
			height: 50rpx;
		}
	}

	.tab-item.active text {
		/* color: #007aff; */
	}
</style>