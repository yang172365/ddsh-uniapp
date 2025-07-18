<template>
	<view class="work-container">
		<!-- 系统管理标题 -->
		<!-- <view class="section-title">系统管理</view> -->
		
		<!-- 宫格布局 -->
		<view class="grid-layout">
			<view 
				class="grid-item"
				v-for="(item, index) in gridList"
				:key="index" 
				@click="changeGrid(index)"
			>
				<view class="card">
					<view class="icon-container">
						<uni-icons 
							:type="item.icon" 
							size="80rpx" 
							color="#333"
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
				// 宫格数据列表
				gridList: [
					{ icon: 'person-filled', text: '用户管理' },
					{ icon: 'staff-filled', text: '角色管理' },
					{ icon: 'color', text: '菜单管理' },
					{ icon: 'settings-filled', text: '部门管理' },
					{ icon: 'heart-filled', text: '岗位管理' },
					{ icon: 'bars', text: '字典管理' },
					{ icon: 'gear-filled', text: '参数设置' },
					{ icon: 'chat-filled', text: '通知公告' },
					{ icon: 'wallet-filled', text: '日志管理' },
					{ icon: 'smallcircle-filled', text: '基础数据' },
					{ icon: 'smallcircle-filled', text: '商户运维' },
					{ icon: 'smallcircle-filled', text: '商户订单管理' }
				]
			}
		},
		methods: {
			changeGrid(index) {
				if (index == 9 || index == 10) { // 基础数据(9)、商户运维(10)
					this.$tab.navigateTo(
						'/pages/foundation/index?index=' + (index + 1) // 原逻辑使用10、11索引
					);
				} else if (index == 11) { // 商户订单管理(11)
					this.$tab.navigateTo(
						'/pages/ordercontrol/index'
					);
				} else {
					this.$modal.showToast('模块建设中~')
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.work-container {
		padding: 30rpx 20rpx;
		background-color: #f5f7fa;
		min-height: 100vh;
	}
	
	// 标题样式
	.section-title {
		font-size: 32rpx;
		color: #333;
		margin-bottom: 20rpx;
		padding-left: 10rpx;
		font-weight: 500;
	}
	
	// 网格布局
	.grid-layout {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 20rpx; // 网格间距
	}
	
	// 网格项
	.grid-item {
		width: 23%; // 4列布局 (100% / 4 - 间距)
	}
	
	// 卡片样式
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
	
	// 图标容器
	.icon-container {
		width: 120rpx;
		height: 120rpx;
		border-radius: 50%;
		background-color: #f5f7fa;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 16rpx;
	}
	
	// 文本样式
	.item-text {
		color: #333;
		font-size: 26rpx;
		text-align: center;
		word-break: break-all;
		line-height: 1.4;
	}
	
	// 适配不同屏幕宽度
	@media screen and (max-width: 375px) {
		.grid-item {
			width: 22%;
		}
		
		.card {
			height: 200rpx;
		}
		
		.uni-icons {
			size: 70rpx !important;
		}
	}
</style>