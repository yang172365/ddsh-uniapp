 <template>
 	<view class="">
 		<u-navbar leftText="返回" title="客户服务" :safeAreaInsetTop="true">
 			<view class="u-nav-slot" slot="left" @click="leftClick">
 				<u-icon name="arrow-left" size="22" color="#000"></u-icon>
 			</view>
 			<view class="u-nav-right" slot="right" @click="rightClick">
 				<image src="/static/images/scanImg.png" mode=""></image>
 			</view>
 		</u-navbar>
 		<view class="top-bu">
 			<u-button type="warning" text="入库订单信息" style="width: 45%;margin-top: 30rpx;" @click="but(1)"
 				v-if="checkPermi(['khfwrkddxx'])"></u-button>
 			<u-button type="warning" text="分拣订单信息" style="width: 45%;margin-top: 30rpx;" @click="but(2)"
 				v-if="checkPermi(['khfwfjddxx'])"></u-button>
 			<u-button type="warning" text="到店订单信息" style="width: 45%;margin-top: 30rpx;" @click="but(3)"
 				v-if="checkPermi(['khfwddddxx'])"></u-button>
 			<u-button type="warning" text="送货到家信息" style="width: 45%;margin-top: 30rpx;" @click="but(4)"
 				v-if="checkPermi(['khfwshdjxx'])"></u-button>
 			<u-button type="warning" text="历史入库信息" style="width: 45%;margin-top: 30rpx;" @click="but(5)"
 				v-if="checkPermi(['khfwlsrkxx'])"></u-button>
 			<u-button type="warning" text="历史分拣信息" style="width: 45%;margin-top: 30rpx;" @click="but(6)"
 				v-if="checkPermi(['khfwlsfjxx'])"></u-button>
 			<u-button type="warning" text="历史到店订单" style="width: 45%;margin-top: 30rpx;" @click="but(7)"
 				v-if="checkPermi(['khfwlsdddd'])"></u-button>
 			<u-button type="warning" text="历史送货到家" style="width: 45%;margin-top: 30rpx;" @click="but(8)"
 				v-if="checkPermi(['khfwlsshdj'])"></u-button>
 			<u-button type="warning" text="入 库" style="width: 45%;margin-top: 30rpx;" @click="but(9)"
 				v-if="checkPermi(['khfwrk'])"></u-button>
 			<u-button type="warning" text="分 拣" style="width: 45%;margin-top: 30rpx;" @click="but(10)"
 				v-if="checkPermi(['khfwfj'])"></u-button>
 			<u-button type="warning" text="到店核销" style="width: 45%;margin-top: 30rpx;" @click="but(11)"
 				v-if="checkPermi(['khfwddhx'])"></u-button>
 			<u-button type="warning" text="送货到家" style="width: 45%;margin-top: 30rpx;" @click="but(12)"
 				v-if="checkPermi(['khfwshdj'])"></u-button>
 		</view>

 	</view>
 </template>

 <script>
 	export default {
 		data() {
 			return {
 				merchantId: ''
 			}
 		},
 		onLoad(op) {
 			console.log('op', op);
 			this.merchantId = op.merchantId
 		},
 		methods: {
 			leftClick() {
 				uni.navigateBack({
 					delta: 1
 				});
 			},
 			but(num) {
 				this.$tab.navigateTo(
 					'/pages/customer/index?type=' + num
 				);
 			},
 			rightClick() {
 				let that = this
 				uni.scanCode({
 					scanType: ['qrCode'],
 					onlyFromCamera: true, // 只允许从相机扫码
 					success: (res) => {
 						let resultmerchantLineId = JSON.parse(res.result).shoppingOrderId
 						let resultchildOrderId;
 						const firstKey = Object.keys(JSON.parse(res.result))[0];
 						if (firstKey == 'childOrderId') {
 							resultchildOrderId = JSON.parse(res.result).childOrderId
 						}
 						if (firstKey == 'shoppingOrderId') {
 							that.$tab.navigateTo(
 								'/pages/customer/detail?shoppingOrderId=' + resultmerchantLineId +
 								'&type=100'+'&orderType=8'
 							);
 						} else if (firstKey == 'childOrderId') {
 							console.log('resultchildOrderId2', resultchildOrderId);
 							that.$tab.navigateTo(
 								'/pages/customer/detail?childOrderId=' + resultchildOrderId +
 								'&type=100'+'&orderType=8'
 							);
 						} else {
 							uni.showToast({
 								title: '该订单不支持当前操作',
 								icon: 'none'
 							})
 						}
 					},
 					fail: (err) => {
 						uni.showToast({
 							title: "取消扫码",
 							icon: "none",
 						});
 					},
 				});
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

 	.u-nav-right {
 		image {
 			width: 50rpx;
 			height: 50rpx;
 		}
 	}

 	::v-deep .u-navbar--fixed {
 		position: relative;
 	}

 	::v-deep .u-navbar__content__title {
 		font-size: 16px;
 		font-weight: 700;
 	}
 </style>