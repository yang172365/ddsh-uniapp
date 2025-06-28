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
							<u--input v-model="Writequery.pocketNumber" disabledColor="#ffffff" placeholder="请输入核销码"
								border="none" type="number" maxlength="10"></u--input>
						</u-form-item>
						<u-form-item label="日期:" prop="selDay" borderBottom @click="dataClick">
							<u--input v-model="Writequery.selDay" disabled disabledColor="#ffffff" placeholder="请选择日期"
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
					<u-button type="primary" text="确 认" style="width: 30%;margin-top: 30rpx;"
						@click="verification"></u-button>
				</view>
			</view>
		</u-popup>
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
	export default {
		data() {
			return {
				tidyshowA: false,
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
						message: '请选择日期',
						trigger: ['change', 'blur']
					}],
				},
				calendarShow: false,
				mode: 'single',
				defaultDateMultiple: [],
				minDate: `${year}-${month *1 - 1}-${1}`,
				maxDate: `${year}-${month *1 + 2}-${1}`,

			}
		},
		methods: {
			init(row) {
				console.log('row', row);
				this.tidyshowA = true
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
			},
			tidyopenA() {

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
					if (!this.Writequery.shoppingOrderId) {
						uni.showToast({
							title: "扫一扫获取主订单",
							icon: "none",
						});
						return
					}
					this.$emit('writesuccress', this.Writequery)
					this.tidyshowA = false
					this.Writequery = {
						shoppingOrderId: '',
						orderNum: '',
						pocketNumber: '',
						selDay: ''
					}
				}).catch(errors => {
					console.log('失败', errors);
				})
			},
			hxscanCode() {
				let that = this
				uni.scanCode({
					scanType: ['qrCode'],
					onlyFromCamera: true, // 只允许从相机扫码
					success: (res) => {
						let resultmerchantLineId = JSON.parse(res.result).shoppingOrderId
						that.Writequery.shoppingOrderId = resultmerchantLineId
						// that.$tab.navigateTo(
						// 	'/pages/delivery/index?type=' + 100 + '&latitude=' +
						// 	that.latitude + '&longitude=' +
						// 	that.longitude + '&childOrderId=' +
						// 	resultmerchantLineId + '&stype=' +
						// 	stype
						// );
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
	}
</style>