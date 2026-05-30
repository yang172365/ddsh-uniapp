<template>
	<view class="">
		<u-popup :show="tidyshow" @close="tidyclose" @open="tidyopen" mode="center" :round="20">
			<view class="tidybox">
				<view class="inp">
					规格名称:
					<u--input style="margin-top: 10rpx;" v-model="queryupdate.specsName" disabled placeholder="请填写规格名称"
						border="surround"></u--input>
				</view>
				<view class="inp">
					限购库存:
					<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="0"
						v-model="queryupdate.bargainMaxSales" :max="10000000" :min="0"></u-number-box>
				</view>
				<view class="inp">
					每人限购:
					<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="0"
						v-model="queryupdate.bargainSales" :max="10000" :min="0"></u-number-box>
				</view>
				<view class="inp" v-if="queryupdate.shareStock==1">
					成本价:
					<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2" disabled
						v-model="queryupdate.inPriceShow" :max="10000" :min="0.01"></u-number-box>
				</view>
				<view class="inp" v-else>
					成本价:
					<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2" disabled
						v-model="queryupdate.inPrice" :max="10000" :min="0.01"></u-number-box>
				</view>
				<view class="inp">
					零售价:
					<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2" disabled
						v-model="queryupdate.price" :max="10000" :min="0.01"></u-number-box>
				</view>
				<view class="inp">
					vip价格:
					<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2" disabled
						v-model="queryupdate.vipPrice" :max="10000" :min="0.01"></u-number-box>
				</view>
				<view class="inp">
					特价:
					<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2"
						v-model="queryupdate.bargainPrice" :max="10000000" :min="0.01"></u-number-box>
				</view>
				<view class="inp">
					VIP特价:
					<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2"
						v-model="queryupdate.bargainVipPrice" :max="10000000" :min="0.01"></u-number-box>
				</view>
				<view class="inp">
					特价时间:
					<view class="bu-l" style="margin-top: 10rpx;" @click="showC=true">
						{{beTimeTitle || '开始时间请选择'}}
					</view>
					<view class="bu-l" style="margin-top: 10rpx;" @click="endTimeClick">
						{{endTimeTitle || '结束时间请选择'}}
					</view>
				</view>
				<view class="action-btn">
					<button @click="tidyshow=false" class="login-btn cu-btn block bg-blue lg round">取消</button>
					<button @click="tidyconC" class="login-btn cu-btn block bg-blue lg round">确定</button>
				</view>
			</view>
		</u-popup>
		<u-datetime-picker ref="datetimePickerC" :show="showC" v-model="queryupdate.bargainStartTimeStr" mode="datetime"
			:formatter="formatter" :minDate="showCminDate" @cancel="cancelshow"
			@confirm="confirmshowC"></u-datetime-picker>
		<u-datetime-picker ref="datetimePickerC" :show="showD" v-model="queryupdate.bargainEndTimeStr" mode="datetime"
			:formatter="formatter" :minDate="showDminDate" @cancel="cancelshow"
			@confirm="confirmshowD"></u-datetime-picker>
	</view>
</template>

<script>
	import {
		commodityMerchantSpecsUpdateSpecialPrice
	} from "@/api/system/bus"
	export default {
		data() {
			return {
				tidyshow: false,
				queryupdate: {},
				listImg: [],
				isSale: true,
				showC: false,
				showD: false,
				beTimeTitle: '',
				endTimeTitle: '',
				showCminDate: null,
				showDminDate: null,
			}
		},
		methods: {
			init(row) {
				this.queryupdate = JSON.parse(JSON.stringify(row))
				this.tidyshow = true
				this.getTimestamp();
			},
			getTimestamp() {
				const now = new Date();
				const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
				this.showCminDate = startOfDay.getTime();
			},
			tidyclose() {
				this.tidyshow = false
			},
			tidyopen() {
				this.tidyshow = true
			},
			formatter(type, value) {
				if (type === 'year') {
					return `${value}年`
				}
				if (type === 'month') {
					return `${value}月`
				}
				if (type === 'day') {
					return `${value}日`
				}
				if (type === 'hour') {
					return `${value}时`
				}
				if (type === 'minute') {
					return `${value}分`
				}
				return value
			},
			cancelshow() {
				this.showC = false
				this.showD = false
			},
			confirmshowC(value, mode) {
				this.beTimeTitle = this.formatTimestamp(value.value)
				this.queryupdate.bargainStartTimeStr = this.formatTimestamp(value.value)
				this.showDminDate = value.value
				this.showC = false
			},
			confirmshowD(value, mode) {
				this.endTimeTitle = this.formatTimestamp(value.value)
				this.queryupdate.bargainEndTimeStr = this.formatTimestamp(value.value)
				this.showD = false
			},
			formatTimestamp(timestamp, flag = false) {
				const date = new Date(timestamp);
				const year = date.getFullYear(); // 年
				const month = String(date.getMonth() + 1).padStart(2, '0'); // 月（需要加1，因为getMonth返回的是0-11）
				const day = String(date.getDate()).padStart(2, '0'); // 日
				const hours = String(date.getHours()).padStart(2, '0'); // 时
				const minutes = String(date.getMinutes()).padStart(2, '0'); // 分
				const seconds = String(date.getSeconds()).padStart(2, '0'); // 秒
				return flag ? `${year}-${month}-${day}` : `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
			},
			endTimeClick() {
				if (this.beTimeTitle == '') {
					uni.showToast({
						title: '请选择开始时间',
						icon: "none"
					})
					return
				}
				this.showD = true
			},
			tidyconC() {
				if (this.queryupdate.bargainSales > this.queryupdate.bargainMaxSales) {
					uni.showToast({
						title: '限购数量不能大于限购库存数量',
						icon: "none"
					})
					return
				}
				if (this.queryupdate.bargainPrice >= this.queryupdate.price) {
					uni.showToast({
						title: '特价不能大于零售价',
						icon: "none"
					})
					return
				}
				if (this.queryupdate.bargainVipPrice >= this.queryupdate.vipPrice) {
					uni.showToast({
						title: 'vip特价不能大于vip价格',
						icon: "none"
					})
					return
				}
				if (this.queryupdate.bargainVipPrice >= this.queryupdate.bargainPrice) {
					uni.showToast({
						title: '特价需要大于等于vip特价',
						icon: "none"
					})
					return
				}
				if (!this.queryupdate.beTimeTitle && !this.queryupdate.endTimeTitle) {
					uni.showToast({
						title: '请选择特价时间',
						icon: "none"
					})
					return
				}
				commodityMerchantSpecsUpdateSpecialPrice(this.queryupdate).then(res => {
					this.tidyshow = false
					uni.showToast({
						title: '修改成功',
						icon: "none"
					})
					this.$emit('successgetList')
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.tidybox {
		height: 90vh;
		width: 90vw;
		overflow-y: auto;
		padding: 40rpx 50rpx;

		.inp {
			margin-bottom: 30rpx;

			.bu-l {
				color: white;
				font-size: 26rpx;
				font-size: 500;
				padding: 15rpx 30rpx;
				background-color: #e52309;
				border-radius: 30rpx;
				margin-right: 20rpx;
				text-align: center;
			}
		}

		.action-btn {
			display: flex;
			justify-content: space-evenly;
		}
	}

	::v-deep .u-number-box__input {
		width: 200rpx !important;
	}
</style>