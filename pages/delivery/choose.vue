<template>
	<view class="">
		<view class="top-bu">
			<u-button type="warning" text="配送订单信息查看" style="width: 45%;margin-top: 30rpx;"
				@click=" bFlag && but(1)"></u-button>
			<u-button type="warning" text="历史配送订单信息查看" style="width: 45%;margin-top: 30rpx;"
				@click="bFlag && but(2)"></u-button>
		</view>
		<view class="top-bu">
			<u-button type="primary" text="取 货" style="width: 45%;margin-top: 30rpx;"
				@click="bFlag &&but(3)"></u-button>
			<u-button type="primary" text="到 货" style="width: 45%;margin-top: 30rpx;"
				@click="bFlag && but(4)"></u-button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				latitude: '29.49983',
				longitude: '120.90385',
				bFlag: true
			}
		},
		onLoad(op) {
			// #ifdef APP
			this.getLocationTap()
			this.bFlag = false
			this.latitude = ''
			this.longitude = ''
			// #endif
		},
		methods: {
			but(num) {
				this.$tab.navigateTo(
					'/pages/delivery/index?type=' + num + '&latitude=' +
					this.latitude + '&longitude=' +
					this.longitude
				);
			},
			getLocationTap: function() {
				const isSystemEnabled = this.checkSystemLocationService();
				if (!isSystemEnabled) {
					uni.showModal({
						title: '权限申请',
						content: '需要系统位置权限，请前往设置开启',
						confirmText: '去设置',
						success: (res) => {
							if (res.confirm) {
								this.openPhoneSystemSettings();
							}
						}
					});
					this.bFlag = true
					this.latitude = ''
					this.longitude = ''
					return
				}
				uni.showLoading({
					title: '定位中'
				});

				uni.getLocation({
					type: 'wgs84 ',
					isHighAccuracy: true,
					success: (res) => {
						console.log('res', res);
						this.bFlag = true
						this.latitude = res.latitude
						this.longitude = res.longitude
						uni.hideLoading();
					},
					fail: (rev) => {
						uni.hideLoading();
						const hasAppPermission = this.checkAppLocationPermission();
						if (!hasAppPermission) {
							uni.showModal({
								title: '权限申请',
								content: '需要应用位置权限，请前往设置开启',
								confirmText: '去设置',
								success: (res) => {
									if (res.confirm) {
										this.openAppPermissionSettings();
									}
								}
							});
							this.bFlag = true
							this.latitude = ''
							this.longitude = ''
							return;
						}
					},

				});
			},
			checkSystemLocationService() {
				let Context = plus.android.importClass('android.content.Context');
				let LocationManager = plus.android.importClass('android.location.LocationManager');
				let main = plus.android.runtimeMainActivity();
				let locationManager = main.getSystemService(Context.LOCATION_SERVICE);
				return (
					locationManager.isProviderEnabled(LocationManager.GPS_PROVIDER) ||
					locationManager.isProviderEnabled(LocationManager.NETWORK_PROVIDER)
				);
			},
			openPhoneSystemSettings() {
				if (uni.getSystemInfoSync().platform == 'android') {
					let Intent = plus.android.importClass('android.content.Intent');
					let Settings = plus.android.importClass('android.provider.Settings');
					let intent = new Intent(Settings.ACTION_LOCATION_SOURCE_SETTINGS);
					let main = plus.android.runtimeMainActivity();
					main.startActivity(intent); // 打开系统设置GPS服务页面
				}
			},
			checkAppLocationPermission() {
				let main = plus.android.runtimeMainActivity();
				let PackageManager = plus.android.importClass('android.content.pm.PackageManager');
				let checkResult = main.checkSelfPermission(
					"android.permission.ACCESS_FINE_LOCATION"
				);
				return checkResult === PackageManager.PERMISSION_GRANTED
			},
			openAppPermissionSettings() {
				let platform = uni.getSystemInfoSync().platform;
				if (platform === 'android') {
					let main = plus.android.runtimeMainActivity();
					let Intent = plus.android.importClass('android.content.Intent');
					let Settings = plus.android.importClass('android.provider.Settings');
					let intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
					let uri = plus.android.invoke(
						'android.net.Uri',
						'fromParts',
						'package',
						main.getPackageName(),
						null
					);
					intent.setData(uri);
					main.startActivity(intent);
				}
			},
		}
	}
</script>

<style lang="scss" scoped>
	.top-bu {
		padding: 60rpx 80rpx;
		display: flex;
		flex-flow: row wrap;
		justify-content: space-between;
	}
</style>