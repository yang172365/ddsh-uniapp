<template>
	<view class="">
		<u-popup :show="tidyshowA" @close="tidycloseA" @open="tidyopenA" mode="center" :round="20">
			<view class="tidyboxA">
				<h3>核 销</h3>
				<u--form labelPosition="left" :model="Writequery" ref="scanForm" :rules="rules">
					<view class="">
						<u-form-item label="核销码:" prop="orderNum" borderBottom>
							<u--input v-model="Writequery.orderNum" disabledColor="#ffffff" placeholder="请输入核销码"
								border="none" type="number" maxlength="4"></u--input>
						</u-form-item>
						<u-form-item label="口袋号:" prop="pocketNumber" borderBottom>
							<u--input v-model="Writequery.pocketNumber" disabledColor="#ffffff" placeholder="请输入口袋号"
								border="none" type="number" maxlength="10"></u--input>
						</u-form-item>
						<u-form-item label="取货日期:" prop="selDay" borderBottom @click="dataClick">
							<u--input v-model="Writequery.selDay" disabled disabledColor="#ffffff" placeholder="请选择取货日期"
								border="none"></u--input>
							<u-icon slot="right" name="arrow-right"></u-icon>
						</u-form-item>
						<u-form-item label="扫码核销:" borderBottom>
							<view class="scanImg">
								<image src="/static/images/scanImg.png" mode="" @click.stop="hxscanCode()"></image>
							</view>
						</u-form-item>
					</view>
				</u--form>
				<view class="" style="display: flex;margin-bottom: 20rpx;">
					<u-button type="primary" text="核 验" style="width: 30%;margin-top: 30rpx;"
						@click="verification"></u-button>
				</view>
				<view class="bubox" v-if="errFlag">
					提示：{{errMes}}
				</view>
				<view class="tidyboxB" v-if="tidyboxBFlag">
					<h4 style="margin-bottom: 20rpx;">
						{{ serveType==1? '送货地址':'订单位置'}}
					</h4>
					<u--textarea style="margin-bottom: 30rpx;" disabled disabledColor="#ffffff" v-model="optPosition"
						:placeholder="''"></u--textarea>
					<view class="subtitlebu">
						<u-button type="primary" text="确认核销" style="width: 35%;margin-top: 10rpx;" @click="subClick"
							v-if="checkPermi(['khfwqrhx'])"></u-button>
						<u-button type="primary" text="订单详情" style="width: 35%;margin-top: 10rpx;" @click="subClickA"
							v-if="dFlag"></u-button>
					</view>
				</view>
			</view>
		</u-popup>
		<!-- 		<u-popup :show="tidyshowB" @close="tidycloseB" @open="tidyopenB" mode="center" :round="20">
			<view class="tidyboxB">
				<h4 style="margin-bottom: 10rpx;">
					{{ serveType==1? '送货上门':'门店自提'}}
				</h4>
				<u--textarea style="margin-bottom: 30rpx;" disabled disabledColor="#ffffff" v-model="optPosition"
					:placeholder="''"></u--textarea>
				<view class="subtitlebu">
					<view class="subtitle" @click="subClick">
						确认核销
					</view>
					<view class="subtitle" @click="subClickA">
						订单详情
					</view>
				</view>
			</view>
		</u-popup> -->
		<u-calendar :show="calendarShow" :defaultDate="defaultDateMultiple" :maxDate="maxDate" :minDate="minDate"
			:mode="mode" @confirm="calendarconfirm" @close="calendarclose" :closeOnClickOverlay="true"></u-calendar>
	</view>
</template>

<script>
	const d = new Date()
	const year = d.getFullYear()
	let month = d.getMonth() + 1
	month = month < 10 ? `0${month}` : month
	const date = d.getDate()
	import {
		orderNumCheck
	} from "@/api/system/userOrder"
	export default {
		data() {
			return {
				tidyshowA: false,
				tidyshowB: false,
				Writequery: {
					shoppingOrderId: '',
					orderNum: '',
					pocketNumber: '',
					selDay: ''
				},
				rules: {
					orderNum: [{
							required: true,
							message: '请输入核销码',
							trigger: ['change', 'blur']
						},
						{
							validator: (rule, value, callback) => {
								if (!value || !/^\d{4}$/.test(value)) {
									callback(new Error('核销码必须是4位数字'));
								} else {
									callback();
								}
							},
							message: '核销码必须是4位数字',
							trigger: ['change', 'blur']
						}
					],
					phoneNum: [{
							required: true,
							message: '请输入手机尾号',
							trigger: ['change', 'blur']
						},
						{
							validator: (rule, value, callback) => {
								if (!value || !/^\d{4}$/.test(value)) {
									callback(new Error('手机尾号必须是4位数字'));
								} else {
									callback();
								}
							},
							message: '手机尾号必须是4位数字',
							trigger: ['change', 'blur']
						}
					],
					pocketNumber: [{
						required: true,
						message: '请输入口袋号',
						trigger: ['change', 'blur']
					}],
					selDay: [{
						required: true,
						message: '请选择取货日期',
						trigger: ['change', 'blur']
					}],
				},
				calendarShow: false,
				mode: 'single',
				defaultDateMultiple: [],
				minDate: `${year}-${month *1 - 1}-${1}`,
				maxDate: `${year}-${month *1 + 2}-${1}`,
				optPosition: '',
				serveType: '',
				errMes: '',
				errFlag: false,
				tidyboxBFlag: false,
				dFlag: true,
				inforow: {}
			}
		},
		methods: {
			init(row, flag = true) {
				this.inforow = row
				this.tidyshowA = true
				this.dFlag = flag
				if (row) {
					this.Writequery.shoppingOrderId = row.id
					this.Writequery.pocketNumber = row.pocketNumber
					this.Writequery.selDay = row.selDay
					this.defaultDateMultiple = [row.selDay]
					this.Writequery.orderNum = ''
				}
			},
			tidycloseA() {
				this.tidyshowA = false
				this.Writequery = {
					shoppingOrderId: '',
					orderNum: '',
					pocketNumber: '',
					selDay: ''
				}
				this.errFlag = false
				this.tidyboxBFlag = false
			},
			tidycloseB() {
				this.tidyshowB = false
				this.tidyshowA = true
			},
			tidyopenA() {

			},
			tidyopenB() {

			},
			dataClick() {
				this.tidyshowA = false
				this.calendarShow = true
			},
			calendarconfirm(e) {
				this.Writequery.selDay = e[0]
				this.defaultDateMultiple = e
				this.calendarclose()
			},
			calendarclose() {
				this.tidyshowA = true
				this.calendarShow = false
			},
			verification() {
				this.$refs.scanForm.validate().then(res => {
					console.log('writesuccress', this.Writequery);
					orderNumCheck({
						selDay: this.Writequery.selDay,
						orderNum: this.Writequery.orderNum,
						pocketNumber: this.Writequery.pocketNumber,
					}).then(res => {
						console.log('res', res);
						let {
							data
						} = res
						console.log('datadata', data);
						if (data.status == 1) {
							this.Writequery.shoppingOrderId = data.shoppingOrderId
							this.errFlag = false
							this.tidyboxBFlag = true
							// this.tidyshowB = true
							// this.tidyshowA = false
							this.serveType = data.serveType
							if (data.serveType == 2) {
								this.optPosition = data.optPosition
							} else {
								this.optPosition = data.communityName + data.communityBuildingName + data
									.address
							}
							if (!this.optPosition) this.optPosition = '暂无详细位置'
						} else {
							this.errFlag = true
							this.errMes = data.message
						}
					})

				}).catch(errors => {
					console.log('失败', errors);
				})
			},
			subClick() {
				this.$emit('writesuccress', this.Writequery)
				this.tidyshowA = false
				this.defaultDateMultiple = []
				this.errMes = ''
				this.errFlag = false
				this.tidyboxBFlag = false
				this.Writequery = {
					shoppingOrderId: '',
					orderNum: '',
					pocketNumber: '',
					selDay: ''
				}
			},
			subClickA() {
				this.$tab.navigateTo(
					'/pages/customer/detail?shoppingOrderId=' + this.Writequery.shoppingOrderId + '&selDay=' + this
					.Writequery
					.selDay + '&pocketNumber=' + this.Writequery
					.pocketNumber
				);
			},
			hxscanCode() {
				let that = this
				uni.scanCode({
					scanType: ['qrCode'],
					onlyFromCamera: true, // 只允许从相机扫码
					success: (res) => {
						// let resultmerchantLineId = JSON.parse(res.result).shoppingOrderId
						function parseAndValidateResult(resultStr) {
							let data = null;
							try {
								data = JSON.parse(resultStr);
							} catch (e) {
								uni.showToast({
									title: '无效二维码',
									icon: 'none'
								})
								throw new Error('JSON 格式错误');
							}

							const requiredFields = ['pocketNumber', 'orderNum', 'selDay'];
							const missingFields = requiredFields.filter(field => !(field in data));
							if (missingFields.length > 0) {
								uni.showToast({
									title: '无效二维码',
									icon: 'none'
								})
								throw new Error(`缺少字段：${missingFields.join(', ')}`);
							}
							return data;
						}
						try {
							const result = parseAndValidateResult(res.result);
							if (this.inforow.id) {
								if (result.orderNum == this.inforow.orderNum && result.pocketNumber == this
									.inforow
									.pocketNumber && result.selDay == this.inforow.selDay) {
									this.Writequery.orderNum = result.orderNum
									this.Writequery.pocketNumber = result.pocketNumber
									this.Writequery.selDay = result.selDay
									this.defaultDateMultiple = [result.selDay]
								} else {
									uni.showToast({
										title: '请扫描对应二维码',
										icon: 'none'
									})
								}
							} else {
								this.Writequery.orderNum = result.orderNum
								this.Writequery.pocketNumber = result.pocketNumber
								this.Writequery.selDay = result.selDay
								this.defaultDateMultiple = [result.selDay]
							}
						} catch (err) {
							console.error('解析失败：', err.message);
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
	.tidyboxA {
		height: auto;
		max-height: 80vh;
		width: 85vw;
		overflow-y: auto;
		padding: 40rpx 50rpx;
		box-sizing: border-box;

		.scanImg {
			display: flex;
			justify-content: flex-end;
			width: 100%;

			image {
				width: 70rpx;
				height: 70rpx;
			}
		}

		.bubox {
			color: #ff5918;
			font-size: 32rpx;
			text-align: center;
			box-sizing: border-box;
			padding: 10rpx 20rpx;
		}
	}

	.tidyboxB {
		padding: 10rpx;
		box-sizing: border-box;
		width: 100%;
		height: 400rpx;

		.subtitlebu {
			display: flex;
			padding: 0 30rpx;
			justify-content: space-between;

			.subtitle {
				text-align: center;
				width: 200rpx;
				height: 70rpx;
				background-color: #ff5918;
				border-radius: 30rpx;
				margin-top: 20rpx;
				color: white;
				font-size: 34rpx;
				line-height: 68rpx;
				font-weight: 600;
				margin: auto;
			}
		}

	}

	::v-deep .u-form-item__body__left {
		width: auto !important;
	}
</style>