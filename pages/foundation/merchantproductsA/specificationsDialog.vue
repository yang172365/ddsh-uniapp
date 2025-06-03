<template>
	<view class="">
		<u-popup :show="tidyshow" @close="tidyclose" @open="tidyopen" mode="center" :round="20">
			<view class="tidybox">
				<view class="inp" v-if="!newflag">
					规格名称:
					<u--input style="margin-top: 10rpx;" v-model="queryupdate.specsName" disabled placeholder="请填写规格名称"
						border="surround"></u--input>
				</view>
				<view class="inp" v-if="newflag">
					是否流转:
					<u-radio-group v-model="queryupdate.circulation" placement="row" style="margin-top: 10rpx;">
						<u-radio :customStyle="{marginBottom: '8px'}" activeColor="#e52309"
							v-for="(item, index) in circulationlist" :key="index" :label="item.label" :name="item.name">
						</u-radio>
					</u-radio-group>
				</view>
				<view class="inp" v-if="newflag">
					是否外售:
					<u-radio-group v-model="queryupdate.saleElsewhere" placement="row" style="margin-top: 10rpx;">
						<u-radio :customStyle="{marginBottom: '8px'}" activeColor="#e52309"
							v-for="(item, index) in saleElsewherelist" :key="index" :label="item.label"
							:name="item.name">
						</u-radio>
					</u-radio-group>
				</view>
				<view class="inp" v-if="newflag && this.queryupdate.specsType==2">
					是否上架:
					<u-radio-group v-model="queryupdate.shelves" placement="row" style="margin-top: 10rpx;">
						<u-radio :customStyle="{marginBottom: '8px'}" activeColor="#e52309"
							v-for="(item, index) in shelveslist" :key="index" :label="item.label" :name="item.name">
						</u-radio>
					</u-radio-group>
				</view>
				<view class="inp" v-if="(queryupdate.specsType==2 && queryupdate.baseSpecsLength>0) || newflag">
					共享库存:
					<u-switch v-model="queryupdate.isShareStock" activeColor="#e52309" size="22"></u-switch>
				</view>
				<view class="" v-if="queryupdate.isShareStock">
					<view class="inp">
						基础规格:
						<u--input style="margin-top: 10rpx;" v-model="queryupdate.baseStock" disabled
							placeholder="请填写基础规格" border="surround"></u--input>
					</view>
					<view class="inp">
						基础单位:
						<u--input style="margin-top: 10rpx;" v-model="queryupdate.baseUnitName" disabled
							placeholder="请填写基础单位" border="surround"></u--input>
					</view>
					<span style="font-size: 16px;">x</span>
					<view class="inp">
						基础比值:
						<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="0"
							v-model="queryupdate.baseNum" :max="10000" :min="1"></u-number-box>
					</view>
					<span style="font-size: 16px;">=</span>
					<view class="inp">
						销售规格:
						<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2"
							v-model="queryupdate.saleStock" :max="10000000" :min="1"></u-number-box>
					</view>
					<view class="inp">
						销售单位:
						<u--input style="margin-top: 10rpx;" v-model="queryupdate.saleUnitName" disabled
							placeholder="请填写销售单位" border="surround"></u--input>
					</view>
					<span style="font-size: 16px;">x</span>
					<view class="inp">
						销售比值:
						<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="0"
							v-model="queryupdate.multipleNum" :max="10000" :min="1"></u-number-box>
					</view>
					<view class="action-btn">
						<button @click="handleCloseShare" class="login-btn cu-btn block bg-blue lg round">重算</button>
						<button @click="changeStock" class="login-btn cu-btn block bg-blue lg round">确定</button>
					</view>
					<view class="inp">
						库存:
						<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2"
							v-model="queryupdate.stockShow" :max="10000000" :min="1" disabled></u-number-box>
					</view>
					<view class="inp">
						成本价:
						<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2"
							v-model="queryupdate.inPriceShow" :max="10000000" :min="0.01" disabled></u-number-box>
					</view>
					<view class="inp">
						零售价(元):
						<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2"
							v-model="queryupdate.price" :max="10000000" :min="1" disabled></u-number-box>
					</view>
					<view class="inp">
						VIP价格(元):
						<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2"
							v-model="queryupdate.vipPrice" :max="10000000" :min="1" disabled></u-number-box>
					</view>
					<view class="inp" v-if="queryupdate.bargain == 1">
						特价(元):
						<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2"
							v-model="queryupdate.bargainPrice" :max="10000000" :min="0.01"></u-number-box>
					</view>
					<view class="inp" v-if="queryupdate.bargain == 1">
						VIP特价(元):
						<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2"
							v-model="queryupdate.bargainVipPrice" :max="10000000" :min="0.01"></u-number-box>
					</view>
					<view class="inp">
						理货时长(分):
						<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2"
							v-model="queryupdate.tallyTime" :max="10000000" :min="0.01"></u-number-box>
					</view>
				</view>
				<view class="" v-if="!queryupdate.isShareStock">
					<view class="inp">
						{{ !newflag? '规格数量':'规格'}}:
						<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="0"
							v-model="queryupdate.specsNum" :max="10000" :min="0"></u-number-box>
					</view>
					<view class="inp">
						单位:
						<u--input style="margin-top: 10rpx;" v-model="queryupdate.unitName" :disabled="!newflag"
							placeholder="请填写单位" border="surround"></u--input>
					</view>
					<view class="inp">
						理货时长(分):
						<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="0"
							v-model="queryupdate.tallyTime" :max="10000" :min="0"></u-number-box>
					</view>
					<view class="inp">
						{{ !newflag? '成本价(元)':'进货价格(元)'}}:
						<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2"
							v-model="queryupdate.inPrice" :max="10000000" :min="0.01" :disabled="!newflag"
							@change="changePrice"></u-number-box>
					</view>
					<view class="inp" v-if="newflag">
						零售加价比例:
						<u--input style="margin-top: 10rpx;" v-model="queryupdate.retailRate" disabled
							placeholder="请填写零售加价比例" border="surround"></u--input>
					</view>
					<view class="inp" v-if="newflag">
						vip加价比例:
						<u--input style="margin-top: 10rpx;" v-model="queryupdate.vipRate" disabled
							placeholder="请填写零售加价比例" border="surround"></u--input>
					</view>
					<view class="inp">
						零售价(元):
						<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2"
							v-model="queryupdate.price" :max="10000000" :min="0.01"></u-number-box>
					</view>
					<view class="inp">
						VIP价格(元):
						<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2"
							v-model="queryupdate.vipPrice" :max="10000000" :min="0.01"></u-number-box>
					</view>

				</view>
				<view class="inp">
					是否开启步长:
					<u-switch v-model="queryupdate.isStepStatus" activeColor="#e52309" size="22"></u-switch>
				</view>
				<view class="inp" v-if="queryupdate.isStepStatus">
					步长:
					<u-number-box style="margin-top: 10rpx;" :step="0.1" decimal-length="2"
						v-model="queryupdate.stepNum" :max="100" :min="0.01"></u-number-box>
				</view>
				<view class="inp" v-if="newflag">
					是否开启特价:
					<u-switch v-model="queryupdate.isBargain" activeColor="#e52309" size="22"></u-switch>
				</view>
				<view class="" v-if="newflag &&  queryupdate.isBargain">
					<view class="inp">
						限购库存:
						<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2"
							v-model="queryupdate.bargainMaxSales" :max="10000000" :min="0"></u-number-box>
					</view>
					<view class="inp">
						每人限购:
						<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2"
							v-model="queryupdate.bargainSales" :max="queryupdate.bargainMaxSales * 1 || 1000000"
							:min="0"></u-number-box>
					</view>
					<view class="inp">
						特价(元):
						<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2"
							v-model="queryupdate.bargainPrice" :max="10000000" :min="0.01"></u-number-box>
					</view>
					<view class="inp">
						VIP特价(元):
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
				</view>
				<view class="action-btn" v-if="!newflag">
					<button @click="tidyshow=false" class="login-btn cu-btn block bg-blue lg round">取消</button>
					<button @click="tidyconC" class="login-btn cu-btn block bg-blue lg round">确定</button>
				</view>
				<view class="action-btn" v-else>
					<button @click="tidyconCB" class="login-btn cu-btn block bg-blue lg round">上一步</button>
					<button @click="tidyconCA" class="login-btn cu-btn block bg-blue lg round">下一步</button>
				</view>
			</view>
		</u-popup>
		<u-datetime-picker ref="datetimePickerC" :show="showC" v-model="queryupdate.dueOrderStartTime" mode="datetime"
			:formatter="formatter" :minDate="showCminDate" @cancel="cancelshow"
			@confirm="confirmshowC"></u-datetime-picker>
		<u-datetime-picker ref="datetimePickerC" :show="showD" v-model="queryupdate.dueOrderEndTime" mode="datetime"
			:formatter="formatter" :minDate="showDminDate" @cancel="cancelshow"
			@confirm="confirmshowD"></u-datetime-picker>
	</view>
</template>

<script>
	import {
		commodityMerchantSpecsUpdateSpecsInfo
	} from "@/api/system/bus"
	export default {
		data() {
			return {
				tidyshow: false,
				queryupdate: {},
				listImg: [],
				isSale: true,
				newflag: false,
				circulationlist: [],
				saleElsewherelist: [],
				shelveslist: [],
				rwo: {},
				beTimeTitle: '',
				endTimeTitle: '',
				showC: false,
				showD: false,
				showCminDate: null,
				showDminDate: null,
			}
		},
		watch: {
			'queryupdate.circulation': {
				handler(val) {
					if (this.queryupdate.isSaleElsewhere && val == 2) {
						this.saleElsewherelist = [{
							name: 0,
							label: '不允许'
						}, {
							name: 1,
							label: '允许'
						}]
					} else {
						this.saleElsewherelist = [{
							name: 0,
							label: '不允许'
						}]
					}
				}
			},
			'queryupdate.isShareStock': {
				handler(val) {
					if (!val) {
						this.queryupdate.price = ''
						this.queryupdate.vipPrice = ''
					} else {
						this.queryupdate.price = this.row.price
						this.queryupdate.vipPrice = this.row.vipPrice
					}
				}
			}
		},
		methods: {
			init(row, newflag = false) {
				this.row = JSON.parse(JSON.stringify(row))
				this.newflag = newflag
				this.queryupdate = JSON.parse(JSON.stringify(row))
				if (newflag) {
					if (!row.isShareStock) {
						this.queryupdate.price = ''
						this.queryupdate.vipPrice = ''
					}
					if (row.isCirculation) {
						this.circulationlist = [{
							name: 1,
							label: '不可流转'
						}, {
							name: 2,
							label: '可流转'
						}]
					} else {
						this.circulationlist = [{
							name: 1,
							label: '不可流转'
						}]
					}
					if (row.isSaleElsewhere && this.queryupdate.circulation == 2) {
						this.saleElsewherelist = [{
							name: 0,
							label: '不允许'
						}, {
							name: 1,
							label: '允许'
						}]
					} else {
						this.saleElsewherelist = [{
							name: 0,
							label: '不允许'
						}]
					}
					if (row.isShelves) {
						this.shelveslist = [{
							name: 0,
							label: '未上架'
						}, {
							name: 1,
							label: '上架'
						}]
					} else {
						this.shelveslist = [{
							name: 0,
							label: '未上架'
						}]
					}
				}
				console.log('this.queryupdate ', this.queryupdate);
				this.getTimestamp();
				this.tidyshow = true
			},
			tidyclose() {
				this.tidyshow = false
			},
			tidyopen() {
				this.tidyshow = true
			},
			getTimestamp() {
				const now = new Date();
				const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
				this.showCminDate = startOfDay.getTime();
			},
			handleCloseShare() {
				// this.shareForm = JSON.parse(JSON.stringify(this.queryupdate))
				this.queryupdate.isShareStock = true
				// if (this.queryupdate.baseSpecsLength > 0) {
				// 	this.queryupdate.baseStock = this.baseSpecs[0].specsNum
				// 	this.queryupdate.baseUnitName = this.baseSpecs[0].unitName
				// }
				this.queryupdate.saleStock = this.queryupdate.specsNum
				this.queryupdate.saleUnitName = this.queryupdate.unitName
			},
			changeStock() {
				console.log('this.queryupdate.stock ', this.queryupdate.stock);
				console.log('this.queryupdate.stock ', this.queryupdate.baseNum);
				console.log('this.queryupdate.stock ', this.queryupdate.multipleNum);
				this.$nextTick(() => {
					console.log('this.queryupdate.stock ', this.queryupdate.baseNum);
					console.log('this.queryupdate.stock ', this.queryupdate.multipleNum);
					this.queryupdate.stockShow = (this.queryupdate.stock / this.queryupdate.baseNum * this
							.queryupdate
							.multipleNum)
						.toFixed(2)
					this.queryupdate.inPriceShow = (this.queryupdate.inPrice * this.queryupdate.baseNum / this
						.queryupdate
						.multipleNum).toFixed(2)
				})
				if (this.newflag) {
					this.changePrice()
					this.changeBargain()
				}
			},
			tidyconC() {
				let params = {}
				// if (this.isSale) {
				// 	this.queryupdate.shareStock = this.queryupdate.isShareStock ? 1 : 2
				// 	this.queryupdate.stepStatus = this.queryupdate.isStepStatus ? 1 : 2
				// } else {
				// 	this.queryupdate.stepStatus = this.queryupdate.isStepStatus ? 1 : 2
				// }
				this.queryupdate.shareStock = this.queryupdate.isShareStock ? 1 : 2
				this.queryupdate.stepStatus = this.queryupdate.isStepStatus ? 1 : 2
				params = this.queryupdate
				if (params.vipPrice >= params.price) {
					uni.showToast({
						title: '销售价需要大于vip价',
						icon: "none"
					})
					return
				}
				if (params.price <= params.bargainPrice) {
					uni.showToast({
						title: '销售价需要大于特价',
						icon: "none"
					})
					return
				}
				if ((this.beTimeTitle && !this.endTimeTitle) || (!this.beTimeTitle && this.endTimeTitle)) {
					uni.showToast({
						title: !this.beTimeTitle ? '特价开始时间不能为空' : '特价结束时间不能为空',
						icon: "none"
					})
					return
				}
				commodityMerchantSpecsUpdateSpecsInfo(params).then(res => {
					this.tidyshow = false
					uni.showToast({
						title: '修改成功',
						icon: "none"
					})
					this.$emit('successgetList')
				})
			},
			changePrice() {
				this.$nextTick(() => {
					this.queryupdate.price = ((this.queryupdate.retailRate + 100) / 100 * this.queryupdate.inPrice)
						.toFixed(2)
					this.queryupdate.vipPrice = ((this.queryupdate.vipRate + 100) / 100 * this.queryupdate.inPrice)
						.toFixed(2)
				})
			},
			changeBargain() {
				if (this.queryupdate.isBargain && this.queryupdate.isShareStock && this.queryupdate.bargainPrice) {
					this.$nextTick(() => {
						this.queryupdate.bargainPrice = (this.queryupdate.bargainPrice * this.queryupdate
							.baseNum / this.queryupdate.multipleNum).toFixed(2)
						this.queryupdate.bargainVipPrice = (this.queryupdate.bargainVipPrice * this.queryupdate
							.baseNum / this.queryupdate.multipleNum).toFixed(2)
					})
				}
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
			tidyconCB() {
				this.$emit('back')
			},
			tidyconCA() {
				console.log('this.queryupdate.price', this.queryupdate.price);
				console.log('this.queryupdate.vipPrice', this.queryupdate.vipPrice);
				if (!this.queryupdate.specsNum) {
					uni.showToast({
						title: '规格不能为空',
						icon: "none"
					})
					return
				}
				if (!this.queryupdate.unitName) {
					uni.showToast({
						title: '单位不能为空',
						icon: "none"
					})
					return
				}
				if (this.queryupdate.vipPrice > this.queryupdate.price) {
					uni.showToast({
						title: '零售价需要大于等于vip价',
						icon: "none"
					})
					return
				}
				if (this.queryupdate.price <= this.queryupdate.bargainPrice) {
					uni.showToast({
						title: '销售价需要大于特价',
						icon: "none"
					})
					return
				}
				if (this.queryupdate.isBargain) {
					if (this.queryupdate.bargainVipPrice > this.queryupdate.bargainPrice) {
						uni.showToast({
							title: '特价需要大于等于vip特价',
							icon: "none"
						})
						return
					}
					if (this.queryupdate.bargainSales > this.queryupdate.bargainMaxSales) {
						uni.showToast({
							title: '限购数量不能大于限购库存数量',
							icon: "none"
						})
						return
					}
				}
				this.$emit('next', this.queryupdate)
			}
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

	::v-deep .u-radio,
	.u-checkbox {
		margin-right: 20rpx;
	}
</style>