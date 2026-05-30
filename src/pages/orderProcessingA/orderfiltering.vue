<template>
	<view class="">
		<u-button class="normal-btn" type="primary" text="订单筛选" @click="fulterClick" color='#ff7f00'></u-button>
		<u-popup :show="tidyshowA" @close="tidycloseA" @open="tidyopenA" mode="center" :round="20">
			<view class="tidyboxA">
				<h3>订单筛选</h3>
				<u--form labelPosition="left" :model="query" ref="uForm">
					<view class="">
						<u-form-item label="日期:" borderBottom @click="sjClick">
							<u--input v-model="query.selDay" disabled disabledColor="#ffffff" placeholder="请选择日期"
								border="none"></u--input>
							<u-icon slot="right" name="arrow-right"></u-icon>
						</u-form-item>
						<u-form-item label="口袋号:" borderBottom>
							<u--input type="number" v-model="query.pocketNumber" placeholder="请输入口袋号"
								border="none"></u--input>
						</u-form-item>
					</view>
					<view class="" style="display: flex;justify-content: space-evenly;">
						<u-button type="primary" text="查 询" style="width: 30%;margin-top: 30rpx;"
							@click="findquery"></u-button>
						<u-button type="primary" text="重 置" style="width: 30%;margin-top: 30rpx;"
							@click="reset"></u-button>
					</view>
				</u--form>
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
				calendarShow: false,
				defaultDateMultiple: [],
				minDate: `${year}-${month *1 - 1}-${1}`,
				maxDate: `${year}-${month *1 + 2}-${1}`,
				mode: 'single',
				query: {
					selDay: '',
					pocketNumber: ''
				},
				tidyshowA: false
			}
		},
		methods: {
			fulterClick() {
				console.log(11111);
				this.tidyshowA = true
			},
			calendarconfirm(e) {
				this.query.selDay = e[0]
				this.defaultDateMultiple = e
				this.calendarclose()
			},
			calendarclose() {
				this.calendarShow = false
				this.tidyshowA = true
			},
			findquery() {
				this.$emit('findsu', this.query)
				this.tidyshowA = false
			},
			reset() {
				this.query.selDay = ''
				this.query.pocketNumber = ''
				this.defaultDateMultiple = []
				this.$emit('findsu', this.query)
				this.tidyshowA = false
			},
			sjClick() {
				this.calendarShow = true
				this.tidyshowA = false
			},
			tidycloseA() {
				this.tidyshowA = false
			},
			tidyopenA() {}
		}
	}
</script>

<style lang="scss" scoped>
	.tidyboxA {
		height: auto;
		width: 70vw;
		overflow-y: auto;
		padding: 40rpx 50rpx;
	}

	::v-deep .u-form-item__body__left {
		width: auto !important;
	}
</style>