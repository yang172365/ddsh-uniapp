<template>
	<view class="normal-login-container">
		<view class="logo-content align-center justify-center flex">
			<text class="title">地道生活</text>
			<text class="text">DDSH</text>
		</view>
		<view class="login-form-content">
			<view class="input-item flex align-center">
				<view class="iconfont icon-user icon"></view>
				<input v-model="loginForm.username" class="input" type="text" placeholder="请输入用户名" maxlength="30" />
			</view>
			<!-- <view class="login-data">
				<view class="input-item flex align-center">
					<view class="iconfont icon-user icon"></view>
					<input v-model="loginForm.code" class="input" type="text" placeholder="请输入验证码" maxlength="30" />
				</view>
				<button @click="handleLogin" class="login-data-btn cu-btn block bg-blue lg round">获取验证码</button>
			</view> -->
			<view class="input-item flex align-center" style="width: 60%;margin: 0px;">
				<view class="iconfont icon-code icon"></view>
				<input v-model="loginForm.code" type="number" class="input" placeholder="请输入验证码" maxlength="4" />
				<view class="login-code">
					<image :src="codeUrl" @click="getCode" class="login-code-img"></image>
				</view>
			</view>
			<view class="input-item flex align-center">
				<view class="iconfont icon-password icon"></view>
				<input v-model="loginForm.password" type="password" class="input" placeholder="请输入密码" maxlength="100" />
			</view>
			<view class="action-btn">
				<button @click="handleLogin" class="login-btn cu-btn block bg-blue lg round">确定</button>
			</view>
			<view class="xieyi text-center">
				<checkbox :class="loginForm.userFlag ? 'checkbox-data' : ''" @click="loginForm.userFlag = !loginForm.userFlag" :checked="loginForm.userFlag" /><text
					@click="handleUserAgrement">《用户协议》</text>
				<checkbox :class="loginForm.privacyFlag ? 'checkbox-data' : ''" @click="loginForm.privacyFlag = !loginForm.privacyFlag" :checked="loginForm.privacyFlag" /><text
					@click="handlePrivacy">《隐私协议》</text>
			</view>
			<view class="text text-center">Copyright @ 2024 All Rights Reservde </view>
		</view>
	</view>
</template>

<script>
	import {
		getCodeImg
	} from '@/api/login'

	export default {
		data() {
			return {
				codeUrl: "",
				globalConfig: getApp().globalData.config,
				loginForm: {
					username: "admin",
					password: "admin123",
					code: "",
					uuid: '',
					userFlag: true,
					privacyFlag: true,
				}
			}
		},
		created() {
			this.getCode()
		},
		methods: {
			// 隐私协议
			handlePrivacy() {
				let site = this.globalConfig.appInfo.agreements[0]
				this.$tab.navigateTo(`/pages/common/webview/index?title=${site.title}&url=${site.url}`)
			},
			// 用户协议
			handleUserAgrement() {
				let site = this.globalConfig.appInfo.agreements[1]
				this.$tab.navigateTo(`/pages/common/webview/index?title=${site.title}&url=${site.url}`)
			},
			// 获取图形验证码
			getCode() {
				getCodeImg().then(res => {
					this.captchaEnabled = res.captchaEnabled === undefined ? true : res.captchaEnabled
					if (this.captchaEnabled) {
						this.codeUrl = 'data:image/gif;base64,' + res.img
						this.loginForm.uuid = res.uuid
					}
				})
			},
			// 登录方法
			async handleLogin() {
				if (this.loginForm.username === "") {
					this.$modal.msgError("请输入您的手机号")
				} else if (this.loginForm.password === "") {
					this.$modal.msgError("请输入您的密码")
				} else if (this.loginForm.code === "" && this.captchaEnabled) {
					this.$modal.msgError("请输入验证码")
				} else if (!this.loginForm.userFlag) {
					this.$modal.msgError("请勾选用户协议")
				} else if (!this.loginForm.privacyFlag) {
					this.$modal.msgError("请勾选隐私协议")
				} else {
					this.$modal.loading("登录中，请耐心等待...")
					this.pwdLogin()
				}
			},
			// 密码登录
			async pwdLogin() {
				this.$store.dispatch('Login', this.loginForm).then(() => {
					this.$modal.closeLoading()
					this.loginSuccess()
				}).catch((err) => {
					this.$modal.msgError(err)
				})
			},
			// 登录成功后，处理函数
			loginSuccess(result) {
				// 设置用户信息
				this.$store.dispatch('GetInfo').then(res => {
					this.$tab.reLaunch('/pages/index')
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	page {
		background-color: #ffffff;
	}
	
	.checkbox-data::before {
		color: red!important;
	}

	.normal-login-container {
		width: 100%;

		.logo-content {
			width: 100%;
			font-size: 40rpx;
			text-align: center;
			padding-top: 25%;
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;

			.title {
				font-size: 60rpx;
				margin-bottom: 10rpx;
			}
		}

		.login-form-content {
			text-align: center;
			margin: 40rpx auto;
			margin-top: 15%;
			width: 80%;

			.login-data {
				display: flex;
				justify-content: center;
				align-items: center;

				.login-data-btn {
					width: 260rpx;
					margin: 0;
				}
			}

			.input-item {
				margin: 40rpx auto;
				background-color: #f5f6f7;
				height: 90rpx;
				border-radius: 40rpx;

				.icon {
					font-size: 38rpx;
					margin-left: 20rpx;
					color: #999;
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
				margin-top: 80rpx;
				height: 90rpx;
				width: 100px;
				position: relative;
				left: 50%;
				transform: translateX(-50%);
				background-color: #FF7F00;
			}

			.reg {
				margin-top: 15px;
			}

			.xieyi {
				color: #333;
				margin-top: 40rpx;
				display: flex;
				justify-content: center;
				align-items: center;
				border-bottom: 2rpx solid #000;
				padding-bottom: 20rpx;
			}

			.text {
				margin-top: 40rpx;
			}


			.login-code {
				height: 80rpx;
				float: right;

				.login-code-img {
					height: 80rpx;
					position: absolute;
					margin-left: 20px;
					width: 200rpx;
				}
			}
		}
	}
</style>