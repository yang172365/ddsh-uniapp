<template>
	<view class="">
		<view class="mine-container" :style="{height: `${windowHeight}px`}">
			<view class="header-section">
				<view class="flex padding justify-between">
					<view class="flex align-center user-flex">
						<image :src="avatar" class="cu-avatar xl round" mode="widthFix">
						</image>
						<view class="user-info">
							<view class="u_title">
								{{ name }}
							</view>
							<view class="u_text">
								{{ phonenumber }}
							</view>
						</view>
					</view>
					<view class="flex align-center" @click="changeUser">
						<view class="iconfont icon-setting" style="font-size: 50rpx;"></view>
					</view>
				</view>
				<view class="user-list">
					<view v-for="item in userList" :key="item.id" @click="changeMe(item.url)">
						<view>{{item.data}}</view>
						<text>{{item.text}}</text>
					</view>
				</view>
			</view>

			<view class="content-section">
				<view class="menu-list">
					<view class="list-cell menu-title">我的服务</view>
					<view v-for="item in menuList" :key="item.id" class="list-cell list-cell-arrow"
						@click="handleToEditInfo(item.page, item.id)">
						<view class="menu-item-box">
							<image :src="item.icon"></image>
							<!-- <view class="iconfont menu-icon" :class="item.icon"></view> -->
							<view>{{item.name}}</view>
						</view>
					</view>
					<view class="list-cell list-cell-arrow" @click="handleLogout">
						<view class="menu-item-box">
							<image src="/static/images/tcdl.png" mode=""></image>
							<!-- <view class="iconfont menu-icon icon-setting"></view> -->
							<view>退出登录</view>
						</view>
					</view>
				</view>

			</view>
		</view>
		<CustomTabBar :current="2" />
	</view>
</template>

<script>
	import config from '@/config'
	import {
		getFansList,
	} from "@/api/system/bus"
	import {
		getCustomerInfo,
	} from "@/api/system/userOrder"
	import CustomTabBar from '@/components/CustomTabBar.vue';
	export default {
		data() {
			return {
				name: this.$store.state.user.userData.nickName || '',
				phonenumber: this.$store.state.user.userData.phonenumber || '',
				avatar: this.$store.state.user.userData.avatar ? config.baseUrl + this.$store.state.user.userData.avatar :
					'/static/profile.jpg',
				menuList: [
					// {
					// 	id: 1,
					// 	icon: 'icon-user',
					// 	name: '我的粉丝',
					// 	page: 'fans/index'
					// },
					{
						id: 2,
						icon: '/static/images/wdewm.png',
						name: '我的二维码',
						page: 'qrCode/index'
					},
					{
						id: 3,
						icon: '/static/images/wdyj.png',
						name: '我的佣金',
						page: 'commission/index'
					},
					// {
					// 	id: 5,
					// 	icon: 'icon-setting',
					// 	name: '我的优惠金卡',
					// 	page: 'discounted/index'
					// },
					{
						id: 4,
						icon: '/static/images/wdsf.png',
						name: '我的身份',
						page: 'identity/index'
					}
				],
				userList: [{
					id: 4,
					text: '优惠金卡',
					data: 0,
					url: '/pages/mine/discounted/index'
				}, {
					id: 5,
					text: '粉丝数量',
					data: 0,
					url: '/pages/mine/fans/FansList'
				}]
			}
		},
		mounted() {
			this.$store.dispatch('GetUserClass').then(res => {
				console.log(res, 'userClass 1')
			})
		},
		components: {
			CustomTabBar
		},
		onLoad() {
			getCustomerInfo().then(res => {
				console.log('res', res);
				if (res.code == 200) {
					this.userList[0].data = res.data.discountGoldCnt
					this.userList[1].data = res.data.fansCnt
				}
			})
		},
		computed: {
			windowHeight() {
				return uni.getSystemInfoSync().windowHeight - 50
			}
		},
		methods: {
			changeUser() {
				this.$tab.navigateTo('/pages/mine/edit/index')
			},
			handleToEditInfo(page, id) {
				if (id == 1) {
					// getFansList({
					// 	pageNum: 1,
					// 	pageSize: 10
					// }).then(res=>{

					// })
					// return
					this.$tab.navigateTo('/pages/mine/fans/FansList')
				} else if (id == 2) {
					this.$tab.navigateTo('/pages/mine/Distribution/index')
				} else if (id == 3) {
					this.$tab.navigateTo('/pages/mine/commission/index')
				} else if (id == 5) {
					this.$tab.navigateTo('/pages/mine/discounted/index')
				} else if (id !== 4) {
					this.$modal.showToast('模块建设中~')
					return
				} else {
					this.$tab.navigateTo('/pages/mine/' + page)
				}
			},
			handleLogout() {
				this.$modal.confirm('确定退出登录吗？').then(() => {
					this.$store.dispatch('LogOut').then(() => {
						console.log(this.$store.state.user)
						this.$tab.reLaunch('/pages/login')
					})
				})
			},
			changeMe(url) {
				console.log('url', url);
				this.$tab.navigateTo(url)
			},
			changCoupomn() {},
			changFans() {}
		}
	}
</script>

<style lang="scss" scoped>
	page {
		background-color: #f5f6f7;
	}

	.mine-container {
		width: 100%;
		height: 100%;


		.header-section {
			margin: 30rpx 30rpx 90rpx;
			background-color: #fff;
			border-radius: 30rpx;

			.login-tip {
				font-size: 36rpx;
				margin-left: 20rpx;
			}

			.cu-avatar {
				border: 4rpx solid #eaeaea;

				.icon {
					font-size: 80rpx;
				}
			}

			.user-flex {
				width: 90%;
			}

			.user-info {
				width: 70%;
				margin-left: 30rpx;

				.u_title {
					font-size: 40rpx;
					line-height: 60rpx;
					color: #000;
					font-weight: 700;
					overflow: hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				}

				.u_twxt {
					color: #ccc;
					line-height: 60rpx;
				}
			}

			.user-list,
			.user-data {
				display: flex;
				justify-content: space-between;
				align-items: center;
				// margin: 30rpx 0;
				padding: 20rpx 30rpx;
				font-size: 30rpx;

				>view {
					display: flex;
					flex-direction: column;
					align-items: center;

					text {
						font-weight: 700;
						margin: 6rpx;
					}
				}
			}
		}

		.content-section {


			.mine-actions {
				margin: 30rpx;
				padding: 40rpx 0px;
				border-radius: 16rpx;
				background-color: white;

				.action-item {
					.icon {
						font-size: 56rpx;
					}

					.text {
						display: block;
						font-size: 26rpx;
						margin: 16rpx 0rpx;
					}
				}
			}

			.menu-list {
				background-color: #fff;
				border-radius: 30rpx;

				image {
					margin-right: 10rpx;
					width: 35rpx;
					height: 35rpx;
				}
			}

			.menu-title {
				font-size: 36rpx;
				font-weight: 700;
			}

			.menu-title::after {
				display: none;
			}
		}
	}
</style>