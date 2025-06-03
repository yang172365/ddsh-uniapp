<template>
	<view class="">
		<u-popup :show="tidyshow" @close="tidyclose" @open="tidyopen" mode="center" :round="20">
			<view class="tidybox">
				<view class="inp" v-if="!newflag">
					规格名称:
					<u--input style="margin-top: 10rpx;" v-model="queryupdate.specsName" disabled placeholder="请填写规格名称"
						border="surround"></u--input>
				</view>
				<view class="inp">
					<view class="" style="margin-top: 10rpx;">
						上午营业时间:{{queryupdate.businessTimeDay}}
					</view>
					<view class="">
						下午营业时间:{{queryupdate.pmBusinessTimeDay}}
					</view>
				</view>
				<view class="inp">
					销售方式:
					<u-radio-group v-model="queryupdate.saleType" placement="row" style="margin-top: 10rpx;">
						<u-radio :customStyle="{marginBottom: '8px'}" activeColor="#e52309"
							v-for="(item, index) in saleTypelist" :key="index" :label="item.label" :name="item.name"
							@change="groupChange">
						</u-radio>
					</u-radio-group>
				</view>
				<view class="inp" v-if="queryupdate.saleType == 1">
					是否延长销售日期:
					<u-radio-group v-model="queryupdate.canSaleOne" placement="row" style="margin-top: 10rpx;">
						<u-radio :customStyle="{marginBottom: '8px'}" activeColor="#e52309"
							v-for="(item, index) in canSalelist" :key="index" :label="item.label" :name="item.name">
						</u-radio>
					</u-radio-group>
				</view>
				<view class="inp" v-if="queryupdate.saleType == 2">
					是否延长销售日期:
					<u-radio-group v-model="queryupdate.canSaleTwo" placement="row" style="margin-top: 10rpx;">
						<u-radio :customStyle="{marginBottom: '8px'}" activeColor="#e52309"
							v-for="(item, index) in canSalelist" :key="index" :label="item.label" :name="item.name">
						</u-radio>
					</u-radio-group>
				</view>
				<view class="inp" v-if="queryupdate.saleType == 1 && queryupdate.canSaleOne == 1">
					延长天数:
					<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="0"
						v-model="queryupdate.saleDaysOne" :max="10000" :min="0"></u-number-box>
				</view>
				<view class="inp"
					v-if="queryupdate.saleType == 1 || queryupdate.saleType == 2 || queryupdate.saleType == 3">
					库存设置{{' '+ (queryupdate.specsNum||'') }}{{ queryupdate.unitName||'' }}:
					<u-checkbox-group style="margin-top: 10rpx;" v-model="queryupdate.inventorySetting" placement="row">
						<u-checkbox :customStyle="{marginBottom: '8px'}" v-for="(item, index) in checkboxList"
							activeColor="#e52309" :key="index" :label="item.label" :name="item.name"
							:disabled="item.disabled">
						</u-checkbox>
					</u-checkbox-group>
				</view>
				<view class="inp"
					v-if="newflag &&( queryupdate.saleType == 1 || queryupdate.saleType == 2 )&& queryupdate.inventorySetting.includes('1')">
					库存数量:
					<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="0" v-model="queryupdate.stock"
						:max="10000" :min="0"></u-number-box>
				</view>
				<view class="inp"
					v-if="newflag &&( queryupdate.saleType == 1 || queryupdate.saleType == 2 )&& queryupdate.inventorySetting.includes('2')">
					预售库存数量:
					<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="0"
						v-model="queryupdate.stockPresale" :max="10000000" :min="0"></u-number-box>
				</view>
				<view class="inp" v-if="queryupdate.saleType == 1 && queryupdate.inventorySetting.includes('2')">
					截止时间:
					<view class="bu-l" style="margin-top: 10rpx;" @click="show=true">
						{{oneTitle || '请选择'}}
					</view>
				</view>
				<view class="inp" v-if="queryupdate.saleType == 2">
					截止时间:
					<view class="bu-l" style="margin-top: 10rpx;" @click="showA=true">
						{{twoTitle || '请选择'}}
					</view>
				</view>
				<view class="inp"
					v-if="(queryupdate.saleType == 1 || queryupdate.saleType == 2) && queryupdate.inventorySetting.includes('2')">
					备货时长(分钟):
					<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="0"
						v-model="queryupdate.stockTime" :max="stockingTimeMax" :min="0"></u-number-box>
				</view>
				<view class="inp" v-if="queryupdate.saleType == 3">
					截止时间:
					<view class="bu-l" style="margin-top: 10rpx;" @click="showB=true">
						{{threeTitle || '请选择'}}
					</view>
				</view>
				<view class="inp" v-if="queryupdate.saleType == 3">
					备货天数(天):
					<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="0"
						v-model="queryupdate.tallyDays" :max="10000" :min="1"></u-number-box>
				</view>
				<view class="inp" v-if="queryupdate.saleType == 3">
					活动时间:
					<view class="bu-l" style="margin-top: 10rpx;" @click="showC=true">
						{{beTimeTitle || '开始时间请选择'}}
					</view>
					<view class="bu-l" style="margin-top: 10rpx;" @click="endTimeClick">
						{{endTimeTitle || '结束时间请选择'}}
					</view>
				</view>
				<view class="inp" v-if="queryupdate.saleType == 3">
					预定方式:
					<u-radio-group v-model="queryupdate.dueOrderType" placement="row" style="margin-top: 10rpx;">
						<u-radio :customStyle="{marginBottom: '8px'}" activeColor="#e52309"
							v-for="(item, index) in dueOrderlist" :key="index" :label="item.label" :name="item.name">
						</u-radio>
					</u-radio-group>
				</view>
				<view class="inp" v-if="queryupdate.saleType == 3 && queryupdate.dueOrderType == 1">
					提前天数(天):
					<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="0"
						v-model="queryupdate.dueOrderBeforeDays" :max="10000"
						:min="queryupdate.tallyDays<2?2:queryupdate.tallyDays"></u-number-box>
				</view>
				<view class="inp" v-if="queryupdate.saleType == 3 && queryupdate.dueOrderType == 2">
					具体日期:
					<view class="bu-l" style="margin-top: 10rpx;" @click="showE=true">
						{{dueOrderTitle || '具体日期请选择'}}
					</view>
				</view>
				<view class="action-btn" v-if="!newflag">
					<button @click="tidyshow=false" class="login-btn cu-btn block bg-blue lg round">取消</button>
					<button @click="tidyconC" class="login-btn cu-btn block bg-blue lg round">确定</button>
				</view>
				<view class="action-btn" v-else>
					<button @click="tidyconCB" class="login-btn cu-btn block bg-blue lg round">上一步</button>
					<button @click="tidyconCA" class="login-btn cu-btn block bg-blue lg round">创建</button>
				</view>
			</view>
		</u-popup>
		<u-datetime-picker ref="datetimePicker" :show="show" v-model="queryupdate.orderOneEndTime" mode="time"
			:filter="timeFilter" @cancel="cancelshow" @confirm="confirmshow"></u-datetime-picker>
		<u-datetime-picker ref="datetimePickerA" :show="showA" v-model="queryupdate.orderTwoEndTime" mode="time"
			:filter="timeFilter" @cancel="cancelshow" @confirm="confirmshowA"></u-datetime-picker>
		<u-datetime-picker ref="datetimePickerB" :show="showB" v-model="queryupdate.orderThreeEndTime" mode="time"
			:filter="timeFilterA" @cancel="cancelshow" @confirm="confirmshowB"></u-datetime-picker>
		<u-datetime-picker ref="datetimePickerC" :show="showC" v-model="queryupdate.dueOrderStartTime" mode="datetime"
			:formatter="formatter" :minDate="showCminDate" @cancel="cancelshow"
			@confirm="confirmshowC"></u-datetime-picker>
		<u-datetime-picker ref="datetimePickerC" :show="showD" v-model="queryupdate.dueOrderEndTime" mode="datetime"
			:formatter="formatter" :minDate="showDminDate" @cancel="cancelshow"
			@confirm="confirmshowD"></u-datetime-picker>
		<u-datetime-picker ref="datetimePickerC" :show="showE" v-model="queryupdate.dueOrderDay" mode="date"
			:formatter="formatter" :minDate="showEminDate" @cancel="cancelshow"
			@confirm="confirmshowE"></u-datetime-picker>
	</view>
</template>

<script>
	import {
		commodityMerchantSpecsUpdateSpecsSaleType
	} from "@/api/system/bus"
	export default {
		data() {
			return {
				tidyshow: false,
				queryupdate: {},
				listImg: [],
				isSale: true,
				saleTypelist: [{
					name: 1,
					label: '常规'
				}, {
					name: 2,
					label: '次日达'
				}, {
					name: 3,
					label: '预定'
				}],
				canSalelist: [{
					name: 1,
					label: '可延长'
				}, {
					name: 2,
					label: '不可延长'
				}],
				checkboxList: [],
				dueOrderlist: [{
					name: 1,
					label: '提前几天下单'
				}, {
					name: 2,
					label: '具体日期后'
				}],
				show: false,
				showA: false,
				showB: false,
				showC: false,
				showD: false,
				showE: false,
				oneTitle: '',
				twoTitle: '',
				threeTitle: '',
				beTimeTitle: '',
				endTimeTitle: '',
				dueOrderTitle: '',
				stockingTimeMax: 1440,
				showCminDate: null,
				showDminDate: null,
				showEminDate: null,
				newflag: false
			}
		},
		watch: {
			'queryupdate.tallyDays'(newVal) {
				this.validateUsername(newVal <= 1 ? 1 : newVal * 1);
			}
		},
		methods: {
			init(row, newflag = false) {
				this.newflag = newflag
				this.queryupdate = JSON.parse(JSON.stringify(row))
				console.log('queryupdate', this.queryupdate);
				if (this.queryupdate.saleType == 1) {
					this.checkboxList = [{
						name: "1",
						label: '库存'
					}, {
						name: "2",
						label: '预售库存'
					}]
				} else {
					this.checkboxList = [{
						name: "2",
						label: '预售库存',
						disabled: true
					}]
				}

				if (this.queryupdate.saleType == 1 && this.queryupdate.inventorySetting.includes('2')) {
					this.oneTitle = this.queryupdate.orderOneEndTime
				}
				if (this.queryupdate.saleType == 2) {
					this.twoTitle = this.queryupdate.orderTwoEndTime
				}
				if (this.queryupdate.saleType == 3) {
					this.threeTitle = this.queryupdate.orderThreeEndTime
				}
				this.getTimestamp();
				this.tidyshow = true
			},
			validateUsername(newVal) {
				console.log('newVal', newVal);
				this.getTimestampA(newVal)
			},
			getTimestamp() {
				const now = new Date();
				const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
				this.showCminDate = startOfDay.getTime();
			},
			getTimestampA(newVal) {
				const now = new Date();
				const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
				startOfDay.setDate(startOfDay.getDate() + newVal);
				this.showEminDate = startOfDay.getTime();
			},
			tidyclose() {
				this.tidyshow = false
			},
			tidyopen() {
				this.tidyshow = true
			},
			tidyconC() {
				console.log(this.queryupdate);
				console.log(this.checkboxList);
				if (this.queryupdate.saleType == 1 && this.queryupdate.inventorySetting.includes('2') && !this.oneTitle) {
					uni.showToast({
						title: '截止时间不能为空',
						icon: "none"
					})
					return
				}
				if (this.queryupdate.saleType == 2 && !this.twoTitle) {
					uni.showToast({
						title: '截止时间不能为空',
						icon: "none"
					})
					return
				}
				if (this.queryupdate.saleType == 3 && !this.threeTitle) {
					uni.showToast({
						title: '截止时间不能为空',
						icon: "none"
					})
					return
				}
				if (this.queryupdate.saleType == 3 && !this.queryupdate.tallyDays) {
					uni.showToast({
						title: '备货天数(天)不能为空',
						icon: "none"
					})
					return
				}
				if ((this.queryupdate.saleType == 3 && !this.beTimeTitle) || (this.queryupdate.saleType == 3 && !this
						.endTimeTitle)) {
					uni.showToast({
						title: '活动时间不能为空',
						icon: "none"
					})
					return
				}
				if (this.queryupdate.saleType == 3 && this.queryupdate.dueOrderType == 2 && !this.dueOrderTitle) {
					uni.showToast({
						title: '具体日期不能为空',
						icon: "none"
					})
					return
				}
				if (this.queryupdate.saleType == 1 && this.queryupdate.inventorySetting.length === 0) {
					uni.showToast({
						title: '请选择库存设置',
						icon: "none"
					})
					return
				}
				if (this.queryupdate.saleType == 3 && this.queryupdate.dueOrderType == 2 && this.queryupdate.dueOrderBeforeDays < this.queryupdate.tallyDays) {
					uni.showToast({
						title: '提前天数应大于等于备货天数',
						icon: "none"
					})
					return
				}

				let stockState = this.queryupdate.saleType === 1 ? this.queryupdate.inventorySetting.includes('1') ? 1 :
					2 : 1
				let stockPresaleState = this.queryupdate.saleType === 1 ? this.queryupdate.inventorySetting.includes('2') ?
					1 :
					2 : 1
				this.queryupdate = {
					...this.queryupdate,
					stockState,
					stockPresaleState,
					orderOneEndTime: stockPresaleState === 2 ? undefined : this.queryupdate.orderOneEndTime,
					stockTime: stockPresaleState === 2 ? 0 : this.queryupdate.stockTime,
				}
				if (this.queryupdate.dueOrderDay) {
					let oDate1 = new Date(this.queryupdate.dueOrderDay);
					let oDate2 = new Date(this.queryupdate.dueOrderStartTime.substring(0, 10));
					if (oDate1.getTime() > oDate2.getTime()) {
						console.log('this.ideaForm', this.ideaForm);
						commodityMerchantSpecsUpdateSpecsSaleType(this.queryupdate).then(res => {
							this.tidyshow = false
							uni.showToast({
								title: '修改成功',
								icon: "none"
							})
							this.$emit('successgetList')
						})
					} else {
						uni.showToast({
							title: '具体日期必须大于活动时间',
							icon: "none"
						})
					}
				} else {
					commodityMerchantSpecsUpdateSpecsSaleType(this.queryupdate).then(res => {
						this.tidyshow = false
						uni.showToast({
							title: '修改成功',
							icon: "none"
						})
						this.$emit('successgetList')
					})
				}

			},
			groupChange(a) {
				console.log(a, 'a');
				if (a == 1) {
					this.checkboxList = [{
						name: "1",
						label: '库存'
					}, {
						name: "2",
						label: '预售库存'
					}]
					this.$nextTick(() => {
						this.$set(this.queryupdate, 'inventorySetting', ['1'])
						this.$set(this.queryupdate, 'stockTime', 0)
					})
				} else {
					this.checkboxList = [{
						name: "2",
						label: '预售库存',
						disabled: true
					}]
					this.$nextTick(() => {
						this.$set(this.queryupdate, 'inventorySetting', ['2'])
						this.$set(this.queryupdate, 'stockTime', 0)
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
			timeFilter(mode, options) {
				if (mode === 'minute') {
					return options.filter((option) => (option * 1) % 5 == 0);
				}
				return options;
			},
			timeFilterA(mode, options) {
				if (mode === 'minute') {
					return options.filter((option) => (option * 1) % 10 == 0);
				}
				return options;
			},
			cancelshow() {
				this.show = false
				this.showA = false
				this.showB = false
				this.showC = false
				this.showD = false
				this.showE = false
			},
			confirmshow(value, mode) {
				this.oneTitle = value.value
				this.queryupdate.orderOneEndTime = value.value
				this.show = false
			},
			confirmshowA(value, mode) {
				this.twoTitle = value.value
				this.queryupdate.orderTwoEndTime = value.value
				this.stockingTimeMax = this.calculateTimeDifference()
				this.showA = false
			},
			confirmshowB(value, mode) {
				this.threeTitle = value.value
				this.queryupdate.orderThreeEndTime = value.value
				this.showB = false
			},
			confirmshowC(value, mode) {
				console.log(value, mode);
				console.log(this.formatTimestamp(value.value));
				this.beTimeTitle = this.formatTimestamp(value.value)
				this.queryupdate.dueOrderStartTime = this.formatTimestamp(value.value)
				this.showDminDate = value.value
				this.showC = false
			},
			confirmshowD(value, mode) {
				this.endTimeTitle = this.formatTimestamp(value.value)
				this.queryupdate.dueOrderEndTime = this.formatTimestamp(value.value)
				this.showD = false
			},
			confirmshowE(value, mode) {
				this.dueOrderTitle = this.formatTimestamp(value.value, true)
				this.queryupdate.dueOrderEndTime = this.formatTimestamp(value.value)
				this.showE = false
			},
			calculateTimeDifference() {
				const businessTimeDay = this.queryupdate.businessTimeDay.split('-')[0].split(':')
				const time1 = new Date()
				time1.setHours(parseInt(businessTimeDay[0]), parseInt(businessTimeDay[1]), 0, 0)
				time1.setDate(time1.getDate() + 1)
				const time2 = new Date()
				const orderTwoEndTime = this.queryupdate.orderTwoEndTime.split(':')
				time2.setHours(parseInt(orderTwoEndTime[0]), parseInt(orderTwoEndTime[1]), 0, 0)
				const diffMs = time1 - time2
				const diffMinutes = Math.floor(diffMs / (1000 * 60))
				return diffMinutes;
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
			tidyconCB() {
				this.$emit('back')
			},
			tidyconCA() {
				if (this.queryupdate.dueOrderDay) {
					let oDate1 = new Date(this.queryupdate.dueOrderDay);
					let oDate2 = new Date(this.queryupdate.dueOrderStartTime.substring(0, 10));
					if (oDate1.getTime() < oDate2.getTime()) {
						uni.showToast({
							title: '具体日期必须大于活动时间',
							icon: "none"
						})
						return
					}
				}
				if (this.queryupdate.saleType == 1 && this.queryupdate.inventorySetting.length === 0) {
					uni.showToast({
						title: '请选择库存设置',
						icon: "none"
					})
					return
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