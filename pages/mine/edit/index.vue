<template>
	<view class="mine-container" :style="{height: `${windowHeight}px`}">
		<!--顶部个人信息栏-->
		<view class="header-section">
			<image :src="avatar" class="cu-avatar xl round" mode="widthFix">
			</image>
		</view>
		<view class="menu-list">
			<view v-for="item in menuList" :key="item.id" class="list-cell" @click="handleToEditInfo(item)">
				<view class="menu-item-box">
					<view class="menu-left">
						<view class="iconfont menu-icon" :class="item.icon"></view>
						<view>{{item.name}}</view>
					</view>
					<view class="menu-right">{{item.data}}</view>
				</view>
			</view>
		</view>
		<view class="action-btn">
			<button @click="changeUser" class="login-btn cu-btn block bg-blue lg round">编辑</button>
			<button @click="changePassword" class="login-btn cu-btn block bg-blue lg round">修改密码</button>
		</view>
	</view>
	</view>
</template>

<script>
	import storage from '@/utils/storage'
	import config from '@/config'

	export default {
		data() {
			return {
				version: getApp().globalData.config.appInfo.version,
				avatar: this.$store.state.user.userData.avatar ? config.baseUrl + this.$store.state.user.userData.avatar : 'http://localhost:8080/static/profile.jpg',
				menuList: [{
						id: 1,
						icon: 'icon-user',
						name: '用户名称',
						data: '',
						text: 'userName'
					},
					{
						id: 2,
						icon: 'icon-setting',
						name: '手机号码',
						data: '',
						text: 'phonenumber'
					},
					{
						id: 3,
						icon: 'icon-setting',
						name: '用户邮箱',
						data: '',
						text: 'email'
					},
					{
						id: 4,
						icon: 'icon-setting',
						name: '所属部门',
						data: '',
						text: ''
					},
					{
						id: 5,
						icon: 'icon-setting',
						name: '所属岗位',
						data: '',
						text: ''
					},
					{
						id: 6,
						icon: 'icon-setting',
						name: '创建日期',
						data: '',
						text: 'createTime'
					}
				]
			}
		},
		mounted() {
			console.log(this.$store.state.user.userData, 'user')
			const user = this.$store.state.user.userData
			if (user && user.userName) {
				this.menuList.forEach((item, index) => {
					item.data = user[item.text]
				})
			}
		},
		computed: {
			windowHeight() {
				return uni.getSystemInfoSync().windowHeight - 50
			}
		},
		methods: {
			changeUser() {
				this.$tab.navigateTo('/pages/mine/edit/user')
			},
			changePassword() {
				this.$tab.navigateTo('/pages/mine/edit/password')
			},
			
			handleToInfo() {
				this.$tab.navigateTo('/pages/mine/info/index')
			},
			handleToEditInfo() {
				this.$tab.navigateTo('/pages/mine/info/edit')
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
			display: flex;
			justify-content: center;
			margin: 30rpx;

			.xl {
				width: 200rpx;
			}
		}


		.menu-list {
			background-color: #fff;
			border-radius: 30rpx;

			.menu-item-box {
				display: flex;
				justify-content: space-between;
				align-items: center;

				.menu-left {
					display: flex;
					justify-content: center;
					align-items: center;
				}
			}
		}
		
		.login-btn {
			margin: 30rpx;
			background-color: #FF7F00;
		}
	}
</style>