<template>
	<view class="container ">
		<view class="top-bu">
			<u-button type="warning" text="筛选" style="width: 30%;margin-top: 30rpx;" @click="fulterClick"
				color='#ff7f00'></u-button>
			<span>粉丝数量:{{alltotal}}</span>
		</view>
		<scroll-view class="scrlist" scroll-y="true" :show-scrollbar="false" scroll-with-animation
			@scrolltolower="scrolltolower">
			<view class="fansbox" v-for="fans in fansList" :key="fans.fansId" @click="fansClick(fans)">
				<view class="fanslist">
					<view class="fansAvatar">
						<image :src="fans.fansAvatar" mode=""></image>
					</view>
					<view class="fanscontent">
						<view class="contfirst">
							<view style="flex: 1;">
								{{fans.fansNickName}}
							</view>
							<view class="">
								订单数量:{{fans.fansOrderCount}}
							</view>
						</view>
						<view style="display: flex;align-items: center;justify-content: space-between;">
							<view class="">
								{{fans.fansName}}
							</view>
							<view class="contthird">
								累计收益:{{fans.income}}
							</view>
						</view>
						<view class="contsecond">
							绑定时间:{{fans.fansCreateTime}}
						</view>

					</view>
				</view>
			</view>
			<view class="moret" v-if="mFlag">
				暂无更多
			</view>
		</scroll-view>
		<u-popup :show="tidyshow" @close="tidyclose" @open="tidyopen" mode="center" :round="20">
			<view class="tidyboxA">
				<h3>筛 选</h3>
				<u--form labelPosition="left" :model="form" ref="scanForm">
					<view class="">
						<u-form-item label="关联时间:" borderBottom @click="dataClick">
							<u--input v-model="form.keyTime" disabled disabledColor="#ffffff" placeholder="请选择关联时间"
								border="none"></u--input>
							<u-icon slot="right" name="arrow-right"></u-icon>
						</u-form-item>
					</view>
				</u--form>
				<view class="" style="display: flex;margin-bottom: 20rpx;">
					<u-button type="primary" text="查 询" style="width: 30%;margin-top: 30rpx;" @click="find"></u-button>
					<u-button type="primary" text="重 置" style="width: 30%;margin-top: 30rpx;" @click="reset"></u-button>
				</view>
			</view>
		</u-popup>
		<u-calendar :show="calendarShow" :defaultDate="defaultDateMultiple" :minDate="minDate" :maxDate="maxDate"
			:monthNum="50" :mode="mode" @confirm="calendarconfirm" @close="calendarclose" :closeOnClickOverlay="true"
			:allowSameDay="true"></u-calendar>
	</view>
</template>

<script>
	import {
		getFansList,
		getFansOrderList
	} from "@/api/system/userOrder"
	const d = new Date()
	const year = d.getFullYear()
	let month = d.getMonth() + 1
	month = month < 10 ? `0${month}` : month
	const date = d.getDate()
	export default {
		data() {
			return {
				form: {
					pageNum: 1,
					pageSize: 10,
					keyTime: '',
					startTime: '',
					endTime: '',
				},
				alltotal: 0,
				mFlag: false,
				fansList: [],
				tidyshow: false,
				calendarShow: false,
				defaultDateMultiple: [],
				minDate: `${year-2}-${1}-${1}`,
				maxDate: `${year}-${month}-${date}`,
				mode: 'range',
			}
		},
		onLoad() {
			this.fansList = []
			this.fncgetFansList()
		},
		methods: {
			fncgetFansList() {
				getFansList(this.form).then(res => {
					if (res.code == 200) {
						this.fansList = this.fansList.concat(res.rows)
						this.alltotal = res.total
					}
				})
			},
			scrolltolower() {
				if (this.fansList.length < this.alltotal) {
					this.form.pageNum++
					this.fncgetFansList()
				} else {
					this.mFlag = true
				}
			},
			fansClick(item) {
				this.$tab.navigateTo('/pages/mine/fans/fansdetail?dataJson=' + encodeURIComponent(JSON.stringify(item)))
			},
			tidyclose() {
				this.tidyshow = false
			},
			tidyopen() {},
			fulterClick() {
				this.tidyshow = true
			},
			find() {
				this.form.pageNum = 1
				this.fansList = []
				this.tidyshow = false
				this.fncgetFansList()
			},
			reset() {
				this.form.keyTime = ''
				this.form.startTime = ''
				this.form.endTime = ''
				this.defaultDateMultiple=[]
				this.find()
			},
			dataClick() {
				this.tidyshow = false
				this.calendarShow = true
			},
			calendarconfirm(e) {
				this.defaultDateMultiple=e
				this.form.keyTime = e[0] + ' - ' + e[e.length - 1]
				this.form.startTime = e[0]
				this.form.endTime = e[e.length - 1] + ' 23:59:59'
				this.calendarclose()
			},
			calendarclose() {
				this.tidyshow = true
				this.calendarShow = false
			},
		}
	}
</script>


<style lang="scss" scoped>
	.container {
		display: flex;
		flex-direction: column;
		height: 93vh;

		.top-bu {
			height: 100rpx;
			padding: 0 30rpx;
			display: flex;
			flex-flow: row wrap;
			justify-content: space-between;
			align-items: baseline;
			span{
				font-size: 36rpx;
				font-weight: 500;
				color: #f12729;
			}
			::v-deep .u-button {
				margin: 0;
			}
		}

		.scrlist {
			// height: calc(100vh - 200rpx);
			flex: 1;
			overflow-y: auto;
			// padding: 0 10rpx;
			box-sizing: border-box;
			padding: 10px;

			.fansbox {
				background-color: white;
				height: auto;
				width: 100%;
				border-bottom: 2rpx solid #ccc;
				padding: 30rpx 25rpx;

				.fanslist {
					display: flex;
					align-items: center;

					.fansAvatar {
						border: 1px solid #999;
						border-radius: 50%;
						width: 140rpx;
						height: 140rpx;

						image {
							width: 100%;
							height: 100%;
						}
					}

					.fanscontent {
						width: 75%;
						margin-left: 20rpx;
						display: flex;
						justify-content: space-between;
						flex-direction: column;

						.contfirst {
							display: flex;
							align-items: center;
							justify-content: space-between;
							font-size: 32rpx;
							font-weight: 600;

						}

						.contsecond {
							font-size: 28rpx;
							color: #ccc;
						}

						.contthird {
							color: #ff7f00;
							font-size: 30rpx;
						}
					}
				}

			}

			.moret {
				text-align: center;
				color: #ccc;
				padding-bottom: 20rpx;
				padding-top: 20rpx;
				font-size: 24rpx;
			}
		}

	}

	.tidyboxA {
		height: auto;
		max-height: 80vh;
		width: 85vw;
		overflow-y: auto;
		padding: 40rpx 50rpx;
		box-sizing: border-box;
	}

	::v-deep .u-form-item__body__left {
		width: auto !important;
	}

	::v-deep .u-popup {
		flex: 0;
	}
</style>