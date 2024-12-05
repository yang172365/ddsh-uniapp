<template>
	<view class="mine-container" :style="{height: `${windowHeight}px`}">
		<!--顶部个人信息栏-->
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
		</view>

		<view class="content-section">
			<!--      <view class="mine-actions grid col-4 text-center">
        <view class="action-item" @click="handleJiaoLiuQun">
          <view class="iconfont icon-friendfill text-pink icon"></view>
          <text class="text">交流群</text>
        </view>
        <view class="action-item" @click="handleBuilding">
          <view class="iconfont icon-service text-blue icon"></view>
          <text class="text">在线客服</text>
        </view>
        <view class="action-item" @click="handleBuilding">
          <view class="iconfont icon-community text-mauve icon"></view>
          <text class="text">反馈社区</text>
        </view>
        <view class="action-item" @click="handleBuilding">
          <view class="iconfont icon-dianzan text-green icon"></view>
          <text class="text">点赞我们</text>
        </view>
      </view> -->

			<view class="menu-list">
				<view class="list-cell menu-title">我的服务</view>
				<view v-for="item in menuList" :key="item.id" class="list-cell list-cell-arrow"
					@click="handleToEditInfo(item.page)">
					<view class="menu-item-box">
						<view class="iconfont menu-icon" :class="item.icon"></view>
						<view>{{item.name}}</view>
					</view>
				</view>
			</view>

		</view>
	</view>
</template>

<script>
	import config from '@/config'

	export default {
		data() {
			return {
				name: this.$store.state.user.userData.nickName || '',
				phonenumber: this.$store.state.user.userData.phonenumber || '',
				version: getApp().globalData.config.appInfo.version,
				avatar: this.$store.state.user.userData.avatar ? config.baseUrl + this.$store.state.user.userData.avatar :
					'http://localhost:8080/static/profile.jpg',
				menuList: [{
						id: 1,
						icon: 'icon-user',
						name: '我的粉丝',
						page: 'fans/index'
					},
					{
						id: 2,
						icon: 'icon-setting',
						name: '我的二维码',
						page: 'qrCode/index'
					},
					{
						id: 3,
						icon: 'icon-setting',
						name: '我的佣金',
						page: 'commission/index'
					},
					{
						id: 4,
						icon: 'icon-setting',
						name: '我的身份',
						page: 'identity/index'
					}
				]
			}
		},
		mounted() {
			this.$store.dispatch('GetUserClass').then(res => {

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
			handleToEditInfo(page) {
				this.$tab.navigateTo('/pages/mine/' + page)
			},

			handleToInfo() {
				this.$tab.navigateTo('/pages/mine/info/index')
			},
			handleToSetting() {
				this.$tab.navigateTo('/pages/mine/setting/index')
			},
			handleToLogin() {
				this.$tab.reLaunch('/pages/login')
			},
			handleToAvatar() {
				this.$tab.navigateTo('/pages/mine/avatar/index')
			},
			handleLogout() {
				this.$modal.confirm('确定注销并退出系统吗？').then(() => {
					this.$store.dispatch('LogOut').then(() => {
						this.$tab.reLaunch('/pages/index')
					})
				})
			},
			handleHelp() {
				this.$tab.navigateTo('/pages/mine/help/index')
			},
			handleAbout() {
				this.$tab.navigateTo('/pages/mine/about/index')
			},
			handleJiaoLiuQun() {
				this.$modal.showToast('QQ群：①133713780、②146013835')
			},
			handleBuilding() {
				this.$modal.showToast('模块建设中~')
			}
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