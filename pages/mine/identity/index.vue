<template>
	<view class="mine-container" :style="{height: `${windowHeight}px`}">
		<view class="mine-header" v-if="userClassVos && userClassVos.length > 0">
			<view class="mine-data" :class="item.classId === classId ? 'mine-checked' : ''" v-for="item in userClassVos"
				:key="item.classId" @click="changeUserClass(item.classId)">职位：{{item.postName}}</view>
		</view>
		<view class="mine-header" v-else>
			<view class="mine-data">暂无职位</view>
		</view>
		<view class="mine-content">
			<view class="mine-list" v-if="userClassData.mainType === 2">
				<view class="mine-title">类型/分类</view>
				<view class="mine-text">{{userClassData.mainTypeData}}/{{userClassData.merchatTypeData}}</view>
			</view>
			<view class="mine-list" v-if="userClassData.mainType === 1">
				<view class="mine-title">类型/运营方式</view>
				<view class="mine-text">{{userClassData.mainTypeData}}/{{userClassData.operateModeData}}</view>
			</view>
			<view class="mine-list">
				<view class="mine-title">部门/部门权限</view>
				<view class="mine-text">{{userClassData.deptName}}/{{userClassData.deptDataScopeData}}</view>
			</view>
			<view class="mine-list">
				<view class="mine-title">职级/职级权限</view>
				<view class="mine-text">{{userClassData.postName}}/{{userClassData.postDataScopeData}}</view>
			</view>
			<view class="mine-list">
				<view class="mine-title">岗位</view>
				<view class="mine-text" v-if="userClassData.canOptRoleName">
					<text v-for="(item, index) in userClassData.canOptRoleName.split(';')" :key="index">{{item}}</text>
				</view>
			</view>
			<view class="mine-list" v-if="userClassData.mergerNamesVest">
				<view class="mine-title">归属范围</view>
				<view class="mine-text" v-if="userClassData.mergerNamesVest">
					<text v-for="(item, index) in userClassData.mergerNamesVest.split(';')" :key="index">{{item}}</text>
				</view>
			</view>
			<view class="mine-list" v-if="userClassData.mergerNames">
				<view class="mine-title">可操作范围</view>
				<view class="mine-text" v-if="userClassData.mergerNames">
					<text v-for="(item, index) in userClassData.mergerNames.split(';')" :key="index">{{item}}</text>
				</view>
			</view>
			<view class="mine-list" v-if="userClassData.mainType == 2 || userClassData.operateMode == '2'">
				<view class="mine-title">归属商户</view>
				<view class="mine-text" v-if="userClassData.merchantNamesVest">
					<text v-for="(item, index) in userClassData.merchantNamesVest.split(';')"
						:key="index">{{item}}</text>
				</view>
			</view>
			<view class="mine-list">
				<view class="mine-title">可操作商户</view>
				<view class="mine-text" v-if="userClassData.merchantNames">
					<text v-for="(item, index) in userClassData.merchantNames.split(';')" :key="index">{{item}}</text>
				</view>
			</view>
		</view>
		<view @click="switchRole" class="action-btn" v-if="userClassVos && userClassVos.length > 0">
			<button class="login-btn cu-btn block bg-blue lg round">切换</button>
		</view>
	</view>
</template>

<script>
	import {
		getMainType,
		getOperateMode,
		getDeptDataScope,
		getPostDataScope,
		getMerchantType,
		changeRole
	} from '@/api/user'

	export default {
		data() {
			return {
				version: getApp().globalData.config.appInfo.version,
				userClassVos: [],
				userClassData: {},
				mainType: [],
				merchatType: [],
				operateMode: [],
				deptDataScope: [],
				postDataScope: [],
				classId: '',
			}
		},
		computed: {
			windowHeight() {
				return uni.getSystemInfoSync().windowHeight - 50
			}
		},
		mounted() {
			const user = this.$store.state.user
			console.log(user, 'uuu');
			if (user.userClass && user.userClass.length > 0) {
				this.userClassVos = user.userClass
				console.log('this.userClassVos',this.userClassVos);
			}
			if (user.roleId) {
				this.classId = user.roleId
				this.userClassData = this.userClassVos.find(item => item.classId === user.roleId)
				getMainType().then((res) => {
					this.mainType = res.data
					if (this.userClassData.mainType === 1) {
						this.userClassData = {
							...this.userClassData,
							mainTypeData: res.data.find(item => item.dictValue === this.userClassData
								.mainType +
								'').dictLabel
						}
					}
				}).catch((err) => {
					this.$modal.showToast(err)
				})
				getMerchantType().then((res) => {
					this.merchatType = res.data
					if (this.userClassData.mainType === 2) {
						const merchantTypeData = this.userClassData.merchantType.split(',')
						let str = ''
						if (merchantTypeData.length > 1) {
							this.merchatType.forEach(item => {
								merchantTypeData.forEach(it => {
									if (item.dictValue === it) {
										str += item.dictLabel + '   '
									}
								})
							})
						} else {
							this.userClassData.mainType === 2 && this.merchatType.find(item => item.dictValue ===
								this.userClassData
								.merchantType +
								'').dictLabel
						}
						console.log(str, 'sss')
						this.userClassData = {
							...this.userClassData,
							merchatTypeData: str
						}
					}
				}).catch((err) => {
					this.$modal.showToast(err)
				})
				getOperateMode().then((res) => {
					this.operateMode = res.data
					this.userClassData = {
						...this.userClassData,
						operateModeData: res.data.find(item => item.dictValue === this.userClassData
							.operateMode +
							'').dictLabel
					}
				}).catch((err) => {
					this.$modal.showToast(err)
				})
				getDeptDataScope().then((res) => {
					this.deptDataScope = res.data
					this.userClassData = {
						...this.userClassData,
						deptDataScopeData: res.data.find(item => item.dictValue === this.userClassData
							.deptDataScope +
							'').dictLabel
					}
				}).catch((err) => {
					this.$modal.showToast(err)
				})
				getPostDataScope().then((res) => {
					this.postDataScope = res.data
					this.userClassData = {
						...this.userClassData,
						postDataScopeData: res.data.find(item => item.dictValue === this.userClassData
							.postDataScope +
							'').dictLabel
					}
				}).catch((err) => {
					this.$modal.showToast(err)
				})
			}
		},
		methods: {
			changeUserClass(id) {
				console.log('id',id);
				this.classId = id
				const userClass = this.userClassVos.find(item => item.classId === id)
				this.$store.commit('SET_MAIN_TYPE', userClass.mainType)
				const merchantTypeData = userClass.merchantType.split(',')
				let str = ''
				if (merchantTypeData.length > 1) {
					this.merchatType.forEach(item => {
						merchantTypeData.forEach(it => {
							if (item.dictValue === it) {
								str += item.dictLabel + '   '
							}
						})
					})
				} else {
					userClass.mainType === 2 && this.merchatType.find(item => item.dictValue ===
						userClass
						.merchantType +
						'').dictLabel
				}
				this.userClassData = {
					...userClass,
					operateModeData: userClass.mainType === 1 && this.operateMode.find(item => item.dictValue ===
						userClass
						.operateMode +
						'').dictLabel,
					merchatTypeData: str,
					mainTypeData: this.mainType.find(item => item.dictValue === userClass.mainType +
						'').dictLabel,
					deptDataScopeData: this.deptDataScope.find(item => item.dictValue === userClass
						.deptDataScope +
						'').dictLabel,
					postDataScopeData: this.postDataScope.find(item => item.dictValue === userClass
						.postDataScope +
						'').dictLabel
				}
			},
			switchRole() {
				console.log(this.classId, '11')
				changeRole(this.classId).then((res) => {
					this.$store.dispatch('SwitchUserClass').then(res => {
						this.$modal.showToast('身份切换成功')
					})
				}).catch((err) => {
					this.$modal.showToast(err)
				})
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

		.mine-header {
			display: flex;
			flex-wrap: wrap;
			// min-height: 80rpx;
			// height: auto;
			.mine-data {
				padding: 5px 10px;
				box-sizing: border-box;
				height: 80rpx;
				display: flex;
				// justify-content: center;
				align-items: center;
				min-width: 33.3%;
				color: #000;
				border-bottom: 2rpx solid #ccc;
				flex: 1;
				font-size: 30rpx;
				
			}

			.mine-checked {
				color: #1890ff;
			}
		}

		.mine-content {

			.mine-list {
				display: flex;
				justify-content: space-between;
				align-items: center;
				min-height: 80rpx;
				border-bottom: 2rpx solid #ccc;
				padding: 0 20rpx;

				.mine-title {
					width: 200rpx;
					font-weight: 700;
				}

				.mine-text {
					display: flex;
					flex-direction: column;
					margin: 20rpx 0;
				}
			}
		}

		.action-btn {
			position: absolute;
			bottom: 0;
			width: 100%;

			.login-btn {
				background-color: #FF7F00;
				border-radius: 0;
			}
		}
	}
</style>