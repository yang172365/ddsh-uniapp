<template>
	<view class="">

		<view class="work-container">
			<uni-swiper-dot class="uni-swiper-dot-box" :info="data" :current="current" field="content">
				<swiper class="swiper-box" :current="swiperDotIndex" @change="changeSwiper">
					<swiper-item v-for="(item, index) in data" :key="index">
						<view class="swiper-item">
							<image :src="item.image" mode="aspectFill" :draggable="false" />
						</view>
					</swiper-item>
				</swiper>
			</uni-swiper-dot>
			<h2 style="margin-top: 20rpx;" v-if="permifilteredListA.length>0">基础数据</h2>
			<view class="grid-layout">
				<view class="grid-item" v-for="item in permifilteredListA" :key="item.id" @click="handlePage(item)">
					<view class="card">
						<view class="icon-container">
							<image :src="item.image" class="item-icon" />
						</view>
					</view>
					<text class="item-text">{{ item.text }}</text>
				</view>
			</view>
			<h2 v-if="permifilteredListB.length>0">商户运维</h2>
			<view class="grid-layout">
				<view class="grid-item" v-for="item in permifilteredListB" :key="item.id" @click="handlePage(item)">
					<view class="card">
						<view class="icon-container">
							<image :src="item.image" class="item-icon" />
						</view>
					</view>
					<text class="item-text">{{ item.text }}</text>
				</view>
			</view>
			<h2 v-if="permigridList.length>0">订单管理</h2>
			<view class="grid-layout">
				<view class="grid-item" v-for="item in permigridList" :key="item.id" @click="handlePageA(item)">
					<view class="card">
						<view class="icon-container">
							<image :src="item.image" class="item-icon" />
						</view>
					</view>
					<text class="item-text">{{ item.text }}</text>
				</view>
			</view>
			<!-- 系统管理标题 -->
			<!-- <view class="section-title">系统管理</view> -->

			<!-- 宫格布局 -->
			<!-- 			<view class="grid-layout">
				<view class="grid-item" v-for="(item, index) in gridList" :key="index" @click="changeGrid(index)">
					<view class="card">
						<view class="icon-container">
							<uni-icons :type="item.icon" size="80rpx" color="#333" />
						</view>
						<text class="item-text">{{ item.text }}</text>
					</view>
				</view>
			</view> -->
		</view>
		<CustomTabBar :current="1" />
	</view>
</template>

<script>
	import CustomTabBar from '@/components/CustomTabBar.vue';
	export default {
		data() {
			return {
				filteredListA: [{
						id: 1,
						image: "/static/images/Semi-finished product.png",
						text: "半成品",
						page: "/pages/orderProcessing/index",
						title: "平台",
						permi: ['bus:halffoodMerchant:list']
					},
					{
						id: 2,
						image: "/static/images/Dishes.png",
						text: "菜品",
						page: "/pages/orderProcessing/index",
						title: "平台",
						permi: ['bus:foodMerchant:list']
					},
					{
						id: 3,
						image: "/static/images/Product.png",
						text: "商品",
						page: "/pages/orderDelivery/index",
						title: "平台",
						permi: ['bus:commodityMerchant:list']
					},
				],
				filteredListB: [{
						id: 4,
						image: "/static/images/Semi-finished product.png",
						text: "半成品",
						page: "/pages/orderProcessing/index",
						title: "平台",
						permi: ['bus:halffoodMerchantUser:list']
					},
					{
						id: 5,
						image: "/static/images/Dishes.png",
						text: "菜品",
						page: "/pages/orderProcessing/index",
						title: "平台",
						permi: ['bus:foodMerchantUser:list']
					},
					{
						id: 6,
						image: "/static/images/Product.png",
						text: "商品",
						page: "/pages/orderProcessing/index",
						title: "平台",
						permi: ['bus:commodityMerchantUser:list']
					},
				],
				// 宫格数据列表
				gridList: [{
						id: 1,
						image: "/static/images/ddcl.png",
						text: "订单处理",
						page: "/pages/orderProcessing/index",
						title: "平台",
						permi: ['shddcllhdr', 'shddcllslh', 'shddlhxxck', 'shddfhdr', 'shddfhls', 'shddfhxxck',
							'shddclqhddxx'
						]
					},
					{
						id: 2,
						image: "/static/images/ddgl.png",
						text: "订单管理",
						page: "/pages/orderProcessing/index",
						title: "平台",
						permi: ['shddzzdh', 'shddzzfh', 'shddzzzzddxxck', 'shddzzlszzddxxck']
					},
					{
						id: 3,
						image: "/static/images/ddps.png",
						text: "订单配送",
						page: "/pages/orderDelivery/index",
						title: "平台",
						permi: ['ddpsqh', 'ddpsdh', 'ddpsxsck', 'ddpslsxxck']
					},
					{
						id: 4,
						image: "/static/images/khfw.png",
						text: "客户服务",
						page: "/pages/orderDelivery/index",
						title: "平台",
						permi: ['khfwrk', 'khfwrkddxx', 'khfwlsrkxx', 'khfwddhx', 'khfwddddxx', 'khfwlsdddd',
							'khfwshdj', 'khfwshdjxx', 'khfwlsshdj', 'khfwfj', 'khfwfjddxx', 'khfwlsfjxx'
						]
					},

				],
				data: [{
						image: ''
					},
					{
						image: ''
					},
					{
						image: ''
					}
				],
				current: 0,
				swiperDotIndex: 0,
			}
		},
		components: {
			CustomTabBar
		},
		computed: {
			permigridList() {
				const userPermi = this.$store.getters && this.$store.getters.permissions || [];
				if (userPermi.includes('*') || userPermi.includes('*:*:*')) {
					return this.gridList;
				}
				return this.gridList.filter(item =>
					item.permi.some(p => userPermi.includes(p))
				);
			},
			permifilteredListA() {
				const userPermi = this.$store.getters && this.$store.getters.permissions || [];
				if (userPermi.includes('*') || userPermi.includes('*:*:*')) {
					return this.filteredListA;
				}
				return this.filteredListA.filter(item =>
					item.permi.some(p => userPermi.includes(p))
				);
			},
			permifilteredListB() {
				const userPermi = this.$store.getters && this.$store.getters.permissions || [];
				if (userPermi.includes('*') || userPermi.includes('*:*:*')) {
					return this.filteredListB;
				}
				return this.filteredListB.filter(item =>
					item.permi.some(p => userPermi.includes(p))
				);
			},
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
			},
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
			},
			handlePageA(item) {
				let {
					id
				} = item
				if (id == 1) {
					this.$tab.navigateTo(
						'/pages/orderProcessingA/choose'
					);
				} else if (id == 3) {
					this.$tab.navigateTo(
						'/pages/delivery/choose'
					);
				} else if (id == 2) {
					this.$tab.navigateTo(
						'/pages/transfer/choose'
					);
				} else if (id == 4) {
					this.$tab.navigateTo(
						'/pages/customer/choose'
					);
				}
			},
			changeSwiper(e) {
				this.current = e.detail.current
			},
		}
	}
</script>

<style lang="scss" scoped>
	.work-container {
		padding: 10rpx 20rpx;
		background-color: #f5f7fa;
		height: calc(100vh - 120px);
		overflow-y: auto;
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
		justify-content: flex-start;
		margin: 10rpx 0;
	}

	// 网格项
	.grid-item {
		width: 24%;
		box-sizing: border-box;
		padding: 10rpx;
		text-align: center;

		.item-text {
			font-size: 30rpx;
			font-weight: 600;
		}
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
		height: 140rpx;
		transition: all 0.2s ease;
		margin-bottom: 15rpx;

		.icon-container {
			height: 110rpx;
			width: 110rpx;

			image {

				width: 100%;
				height: 100%;
			}
		}

		&:hover {
			box-shadow: 0 8rpx 20rpx rgba(0, 0, 0, 0.12);
			transform: translateY(-2rpx);
		}

		&:active {
			box-shadow: 0 2rpx 6rpx rgba(0, 0, 0, 0.1);
			transform: translateY(1rpx);
		}
	}


	// 文本样式
	.item-text {
		color: #333;
		font-size: 26rpx;
		text-align: center;
		word-break: break-all;
		line-height: 1.4;
	}

	// // 适配不同屏幕宽度
	// @media screen and (max-width: 375px) {
	// 	.grid-item {
	// 		width: 25%;
	// 	}

	// 	.card {
	// 		height: 200rpx;
	// 	}

	// 	.uni-icons {
	// 		size: 70rpx !important;
	// 	}
	// }

	::v-deep .uni-swiper__warp {
		height: 250rpx !important;
	}
</style>