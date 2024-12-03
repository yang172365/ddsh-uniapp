<template>
	<view class="mine-container" :style="{height: `${windowHeight}px`}">
		<view class="menu-list">
			<view class="input-item flex align-center">
				<view class="text">旧密码</view>
				<input v-model="loginForm.oldPassword" type="password" class="input" placeholder="请输入旧密码"
					maxlength="100" />
			</view>
			<view class="input-item flex align-center">
				<view class="text">新密码</view>
				<input v-model="loginForm.newPassword" type="password" class="input" placeholder="请输入新密码"
					maxlength="100" />
			</view>
			<view class="input-item flex align-center">
				<view class="text">输认密码</view>
				<input v-model="loginForm.password" type="password" class="input" placeholder="请输认新密码"
					maxlength="100" />
			</view>
			<view @click="handleLogin" class="action-btn">
				<button class="login-btn cu-btn block bg-blue lg round">确定</button>
			</view>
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
				loginForm: {
					oldPassword: '',
					newPassword: '',
					password: ''
				}
			}
		},
		computed: {
			windowHeight() {
				return uni.getSystemInfoSync().windowHeight - 50
			}
		},
		methods: {
			handleLogin() {
				if (this.loginForm.oldPassword === "") {
					this.$modal.msgError("请输入您的旧密码")
				} else if (this.loginForm.newPassword === "") {
					this.$modal.msgError("请输入您的新密码")
				} else if (this.loginForm.password === "") {
					this.$modal.msgError("请输认您的新密码")
				} else if (this.loginForm.password !== this.loginForm.newPassword) {
					this.$modal.msgError("您两次输入的新密码不相同")
				} else {
					this.$store.dispatch('UpdatePwd', this.loginForm).then(() => {
						this.$tab.reLaunch('/pages/login')
					}).catch((err) => {
						this.$modal.msgError(err)
					})
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	page {
		background-color: #f5f6f7;
	}

	.mine-container {
		position: relative;
		width: 100%;
		height: 100%;

		.input-item {
			margin: 40rpx auto;
			height: 90rpx;
			border-bottom: 2rpx solid #ccc;

			.text {
				width: 130rpx;
			}

			.input {
				width: 100%;
				font-size: 28rpx;
				line-height: 40rpx;
				text-align: left;
				padding-left: 30rpx;
			}
		}
		
		.login-btn {
			background-color: #FF7F00;
		}
	}
</style>