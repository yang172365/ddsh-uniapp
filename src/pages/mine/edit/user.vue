<template>
	<view class="mine-container" :style="{height: `${windowHeight}px`}">
		<view class="header-section">
			<image @click="changeAvatar" :src="avatarfile.path" class="cu-avatar xl round" mode="widthFix">
			</image>
		</view>
		<view class="menu-list">
			<view class="input-item flex align-center">
				<view class="text">用户名</view>
				<input v-model="loginForm.nickName" type="text" class="input" placeholder="请输入用户名" maxlength="100" />
			</view>
			<view class="input-item flex align-center">
				<view class="text">手机号码</view>
				<input v-model="loginForm.phonenumber" type="text" class="input" placeholder="请输入手机号码"
					maxlength="100" />
			</view>
			<view class="input-item flex align-center">
				<view class="text">邮箱</view>
				<input v-model="loginForm.email" type="email" class="input" placeholder="请输入邮箱" maxlength="100" />
			</view>
			<view class="input-item flex align-center">
				<view class="text">性别</view>
				<radio-group @change="changeSex" name="sex">
					<label>
						<radio value="0" :checked="loginForm.sex === '0'" /><text>男</text>
					</label>
					<label>
						<radio value="1" :checked="loginForm.sex === '1'" /><text>女</text>
					</label>
				</radio-group>
			</view>
			<view @click="handleLogin" class="action-btn">
				<button class="login-btn cu-btn block bg-blue lg round">确定</button>
			</view>
		</view>
	</view>
</template>

<script>
	import storage from '@/utils/storage'
	import config from '@/config'
	import {
		uploadAvatar
	} from "@/api/system/user"
	export default {
		data() {
			return {
				version: getApp().globalData.config.appInfo.version,
				avatarfile: {
					path: '/static/profile.jpg'
				},
				loginForm: {
					nickName: '',
					phonenumber: '',
					email: '',
					sex: '0'
				},
				avatarFlag: false,
				imgFile: {}
			}
		},
		mounted() {
			console.log(this.$store.state.user.userData, 'user')
			const user = this.$store.state.user.userData
			if (user && user.userName) {
				this.loginForm = {
					nickName: user.nickName,
					phonenumber: user.phonenumber,
					email: user.email,
					sex: user.sex
				}
				if (user.avatar) {
					this.avatarfile.path = config.baseUrl + user.avatar
				}
			}
			uni.$on('refreshPreviousPage', (data) => {
				console.log('data', data);
				console.log('data', data.data.fileName);
				this.imgFile = data.data
				// this.refreshPage(data);
				this.avatarFlag = true
				this.avatarfile.path = config.baseUrl + data.data.fileName
			});
		},
		computed: {
			windowHeight() {
				return uni.getSystemInfoSync().windowHeight - 50
			}
		},
		methods: {
			changeAvatar() {
				var _this = this
				uni.chooseImage({
					success: function(res) {
						console.log('res', res);
						// _this.avatarfile = res.tempFiles[0]
						_this.$tab.navigateTo('/pages/mine/avatar/indexA?img=' + res.tempFiles[0].path)
						// _this.avatarFlag = true
					},
				})
			},
			changeSex(e) {
				this.loginForm.sex = e.detail.value
			},
			handleLogin() {
				if (this.avatarFlag) {
					console.log(this.avatarfile, 'sss', this.$store.state.user)
					// uni.uploadFile({
					// 	url: '/api/prod-api/system/user/profile/avatar', //仅为示例，非真实的接口地址
					// 	filePath: this.avatarfile.path,
					// 	name: this.avatarfile.name,
					// 	formData: {
					// 		'avatarfile': this.avatarfile
					// 	},
					// 	header: {
					// 		'authorization': this.$store.state.user.token
					// 	},
					// 	success: (uploadFileRes) => {
					// 		console.log(uploadFileRes.data);
					// 		this.avatarfile.path = config.baseUrl + uploadFileRes.data.imgUrl
					// 	}
					// });
					let data = {
						name: 'avatarfile',
						filePath: this.imgFile.filePath,
					}
					uploadAvatar(data).then(uploadFileRes => {
						if (uploadFileRes.code == 200) {
							this.$store.commit('SET_USER_DATA', {
								...this.$store.state.user.userData,
								avatar: uploadFileRes.imgUrl
							})
						}
					})
				}
				if (this.loginForm.nickName === "") {
					this.$modal.showToast("请输入您的用户名")
				} else if (this.loginForm.phonenumber === "") {
					this.$modal.showToast("请输入您的手机号码")
				} else if (this.loginForm.email === "") {
					this.$modal.showToast("请输入您的邮箱")
				} else {
					this.$store.dispatch('UpdateUser', this.loginForm).then(() => {
						this.$store.commit('SET_USER_DATA', {
							...this.$store.state.user.userData,
							...this.loginForm
						})
						this.$modal.showToast('个人信息修改成功')
					}).catch((err) => {
						this.$modal.showToast(err)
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

		.header-section {
			display: flex;
			justify-content: center;
			margin: 30rpx;

			.xl {
				width: 200rpx;
			}
		}

		.input-item {
			margin: 40rpx auto;
			height: 90rpx;
			border-bottom: 2rpx solid #ccc;

			.text {
				width: 140rpx;
			}

			.input {
				width: 100%;
				font-size: 28rpx;
				line-height: 40rpx;
				text-align: left;
				padding-left: 30rpx;
			}
		}

		.input-item ::v-deep .uni-radio-input {
			width: 30rpx !important;
			height: 30rpx !important;
			margin-right: 6rpx;
		}

		.uni-label-pointer {
			margin-right: 20rpx;
		}

		uni-radio::before,
		uni-checkbox::before {
			right: 8rpx;
			font-size: 28rpx;
		}

		.login-btn {
			background-color: #FF7F00;
		}
	}
</style>