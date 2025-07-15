<template>
    <view class="container">
        <u-navbar leftText="返回" title="订单配送" :safeAreaInsetTop="true">
            <view class="u-nav-slot" slot="left" @click="leftClick">
                <u-icon name="arrow-left" size="22" color="#000"></u-icon>
                <image src="/static/images/scanImg.png" mode="aspectFit" @click.stop="rightClick(1)"></image>
                <text @click.stop="rightClick(1)">取货</text>
            </view>
            <view class="u-nav-right" slot="right" @click="rightClick(2)">
                <image src="/static/images/scanImg.png" mode="aspectFit"></image>
                <text>到货</text>
            </view>
        </u-navbar>

        <view class="content-wrapper">
            <view class="top-bu">
                <u-button
                    class="normal-btn"
                    type="warning"
                    text="配送订单信息查看"
                    style="width: 45%;margin-top: 30rpx;"
                    @click="bFlag && but(1)"
                    v-if="checkPermi(['ddpsxsck'])"
                ></u-button>
                <u-button
                    class="normal-btn"
                    type="warning"
                    text="历史配送订单信息查看"
                    style="width: 45%;margin-top: 30rpx;"
                    @click="bFlag && but(2)"
                    v-if="checkPermi(['ddpslsxxck'])"
                ></u-button>
            </view>
            <view class="top-bu">
                <u-button
                    class="special-btn"
                    type="primary"
                    text="取 货"
                    style="width: 45%;margin-top: 30rpx;"
                    @click="bFlag && but(3)"
                    v-if="checkPermi(['ddpsqh'])"
                ></u-button>
                <u-button
                    class="special-btn"
                    type="primary"
                    text="到 货"
                    style="width: 45%;margin-top: 30rpx;"
                    @click="bFlag && but(4)"
                    v-if="checkPermi(['ddpsdh'])"
                ></u-button>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            latitude: '29.49983',
            longitude: '120.90385',
            bFlag: true,
            merchantId: ''
        };
    },
    onLoad(op) {
        // #ifdef APP
        this.getLocationTap();
        this.bFlag = false;
        this.latitude = '';
        this.longitude = '';
        // #endif
        console.log('op', op);
        this.merchantId = op.merchantId;
    },
    methods: {
        but(num) {
            this.$tab.navigateTo(
                `/pages/delivery/index?type=${num}&latitude=${this.latitude}&longitude=${this.longitude}&merchantId=${this.merchantId}`
            );
        },
        rightClick(stype) {
            let that = this;
            console.log('stype', stype);
            uni.scanCode({
                scanType: ['qrCode'],
                onlyFromCamera: true,
                success: (res) => {
                    let resultmerchantLineId = JSON.parse(res.result).childOrderId;
                    const firstKey = Object.keys(JSON.parse(res.result))[0];
                    if (firstKey === 'childOrderId') {
                        that.$tab.navigateTo(
                            `/pages/delivery/index?type=100&latitude=${that.latitude}&longitude=${that.longitude}&childOrderId=${resultmerchantLineId}&stype=${stype}&merchantId=${that.merchantId}`
                        );
                    } else {
                        uni.showToast({
                            title: '该订单不支持当前操作',
                            icon: 'none'
                        });
                    }
                },
                fail: (err) => {
                    uni.showToast({
                        title: "取消扫码",
                        icon: "none"
                    });
                }
            });
        },
        leftClick() {
            uni.navigateBack({
                delta: 1
            });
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
                this.bFlag = true;
                this.latitude = '';
                this.longitude = '';
                return;
            }
            uni.showLoading({
                title: '定位中'
            });

            uni.getLocation({
                type: 'wgs84 ',
                isHighAccuracy: true,
                success: (res) => {
                    console.log('res', res);
                    this.bFlag = true;
                    this.latitude = res.latitude;
                    this.longitude = res.longitude;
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
                        this.bFlag = true;
                        this.latitude = '';
                        this.longitude = '';
                        return;
                    }
                }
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
            if (uni.getSystemInfoSync().platform === 'android') {
                let Intent = plus.android.importClass('android.content.Intent');
                let Settings = plus.android.importClass('android.provider.Settings');
                let intent = new Intent(Settings.ACTION_LOCATION_SOURCE_SETTINGS);
                let main = plus.android.runtimeMainActivity();
                main.startActivity(intent);
            }
        },
        checkAppLocationPermission() {
            let main = plus.android.runtimeMainActivity();
            let PackageManager = plus.android.importClass('android.content.pm.PackageManager');
            let checkResult = main.checkSelfPermission(
                "android.permission.ACCESS_FINE_LOCATION"
            );
            return checkResult === PackageManager.PERMISSION_GRANTED;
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
        }
    }
};
</script>

<style lang="scss" scoped>
.container {
    min-height: 100vh;
    background-color: #f7f9fc;
}

.content-wrapper {
    padding: 30rpx 60rpx;
    max-width: 1200px;
    margin: 0 auto;
}

.top-bu {
    padding: 40rpx 0;
    display: flex;
    flex-flow: row wrap;
    justify-content: space-between;
    gap: 20rpx;

    @media (min-width: 768px) {
        padding: 60rpx 0;
    }
}

/* 导航栏布局优化 */
.u-nav-slot, .u-nav-right {
    display: flex;
    align-items: center;
    gap: 10rpx;
}

.u-nav-slot image, .u-nav-right image {
    width: 50rpx !important; /* 恢复原始大小 */
    height: 50rpx !important; /* 恢复原始大小 */
    mode: aspectFit !important;
}

.u-nav-slot image {
    margin-left: 20rpx !important; /* 恢复原始间距 */
    margin-right: 10rpx !important;
}

.u-nav-right image {
    margin-right: 10rpx !important;
}

.u-nav-slot text, .u-nav-right text {
    font-size: 28rpx !important; /* 增大文字大小 */
    color: #333;
    margin-left: 5rpx;
}

::v-deep .u-navbar--fixed {
    position: relative;
}

::v-deep .u-navbar__content__title {
    font-size: 16px;
    font-weight: 700;
}

/* 普通按钮样式优化 */
::v-deep .normal-btn .u-button__text {
    color: #ff8428;
    font-weight: 500;
    font-size: 24rpx;
    line-height: 1.3;
    padding: 0 10rpx;
}

::v-deep .normal-btn.u-button {
    background-color: #ffffff;
    border: 1rpx solid #ff8428;
    border-radius: 12rpx;
    box-shadow: 0 6rpx 12rpx rgba(255, 132, 40, 0.15);
    transition: all 0.2s ease;
    height: 80rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    background-image: linear-gradient(to bottom, #ffffff, #fff8f0);
    &:active {
        transform: translateY(2rpx);
        box-shadow: 0 3rpx 6rpx rgba(255, 132, 40, 0.2);
        background-color: #fff0e0;
        background-image: none;
    }
}

/* 取货/到货按钮样式 */
::v-deep .special-btn.u-button {
    border-radius: 40rpx;
    border: 1rpx solid #ff8428;
    box-shadow: 0 6rpx 12rpx rgba(255, 132, 40, 0.15);
    transition: all 0.2s ease;
    height: 80rpx;
    font-weight: 600;
    font-size: 28rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #ff8428;
    &:active {
        transform: translateY(2rpx);
        box-shadow: 0 3rpx 6rpx rgba(255, 132, 40, 0.2);
        background-color: #ff6600;
    }
    .u-button__text {
        color: #fff;
        font-size: 28rpx !important;
        font-weight: bold;
        padding: 0 16rpx;
    }
}
</style>