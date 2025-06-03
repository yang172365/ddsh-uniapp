<template>
	<view class="">
		<u-popup :show="tidyshow" @close="tidyclose" @open="tidyopen" mode="center" :round="20">
			<view class="tidybox">
				<view class="inp">
					销售方式:
					<u-radio-group v-model="queryupdate.saleType" placement="row" style="margin-top: 10rpx;" disabled>
						<u-radio :customStyle="{marginBottom: '8px'}" activeColor="#e52309"
							v-for="(item, index) in saleTypelist" :key="index" :label="item.label" :name="item.name">
						</u-radio>
					</u-radio-group>
				</view>
				<view class="inp">
					单位:
					<u--input style="margin-top: 10rpx;" v-model="queryupdate.specsName" disabled placeholder="请填写单位"
						border="surround"></u--input>
				</view>
				<view class="inp">
					规格:
					<u--input style="margin-top: 10rpx;" v-model="queryupdate.specsNum + queryupdate.unitName" disabled
						placeholder="请填写规格" border="surround"></u--input>
				</view>
				<view class="inp">
					当前库存:
					<u--input style="margin-top: 10rpx;" v-model="queryupdate.stock" disabled placeholder="请填写当前库存"
						border="surround"></u--input>
				</view>
				<view class="inp">
					当前预售库存:
					<u--input style="margin-top: 10rpx;" v-model="queryupdate.stockPresale" disabled
						placeholder="请填写当前预售库存" border="surround"></u--input>
					<view style="margin-top: 10rpx;" v-if="queryupdate.stockPresaleState == 1" class="bu-l"
						@click="submitStockPersale">重设预售库存
					</view>
				</view>
				<view class="inp">
					当前成本价:
					<u--input style="margin-top: 10rpx;" v-model="queryupdate.inPrice" disabled placeholder="请填写当前成本价"
						border="surround"></u--input>
				</view>
				<view class="inp">
					当前零售价:
					<u--input style="margin-top: 10rpx;" v-model="queryupdate.price" disabled placeholder="请填写当前零售价"
						border="surround"></u--input>
				</view>
				<view class="inp">
					当前VIP价:
					<u--input style="margin-top: 10rpx;" v-model="queryupdate.vipPrice" disabled placeholder="请填写当前VIP价"
						border="surround"></u--input>
				</view>
				<view class="inp">
					设置类型:
					<u-radio-group v-model="queryupdate.type" placement="row" style="margin-top: 10rpx;">
						<u-radio :customStyle="{marginBottom: '8px'}" activeColor="#e52309"
							v-for="(item, index) in typelist" :key="index" :label="item.label" :name="item.name">
						</u-radio>
					</u-radio-group>
				</view>
				<view class="inp">
					库存类型:
					<u-radio-group v-model="stockForm.stockType" placement="row" style="margin-top: 10rpx;">
						<u-radio :customStyle="{marginBottom: '8px'}" activeColor="#e52309"
							v-for="(item, index) in stockTypelist" :key="index" :label="item.label" :name="item.name">
						</u-radio>
					</u-radio-group>
				</view>
				<view class="inp">
					{{queryupdate.type == 1 ? '增加库存数量' : queryupdate.type == 2 ? '减少库存数量' : '重设库存数量'}}:
					<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2" v-model="stockForm.stock"
						:max="10000000" :min="0"></u-number-box>
				</view>
				<view class="inp" v-if="queryupdate.type != 2 && queryupdate.stockType != 2">
					成本价(元):
					<u-number-box style="margin-top: 10rpx;" :step="1" decimal-length="2"
						v-model="stockForm.inPriceInput" :max="10000000" :min="0.01"></u-number-box>
				</view>
				<view class="action-btn">
					<button @click="tidyshow=false" class="login-btn cu-btn block bg-blue lg round">取消</button>
					<button @click="tidyconC" class="login-btn cu-btn block bg-blue lg round">确定</button>
				</view>
			</view>
		</u-popup>
		<u-popup :show="tidyshowA" @close="tidycloseA" @open="tidyopenA" mode="center" :round="20">
			<view class="tidyboxA">
				<h3>重设预售库存</h3>
				<u--input style="margin:20rpx 0 ;" placeholder="请输入重设预售库存" border="surround" v-model="stockPresale"
					type="number"></u--input>
				<view class="action-btn">
					<button @click="tidyshowA=false" class="login-btn cu-btn block bg-blue lg round">取消</button>
					<button @click="tidyconCA" class="login-btn cu-btn block bg-blue lg round">确定</button>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		commodityMerchantSpecsUpdateSpecsInfo,
		updateStockPresale,
		commodityMerchantSpecsUpdateStock,
		commodityMerchantSpecsAddStock,
		commodityMerchantSpecsReduceStock,
	} from "@/api/system/bus"
	export default {
		data() {
			return {
				tidyshow: false,
				tidyshowA: false,
				queryupdate: {},
				stockForm: {
					stockType: 1,
					stock: '',
					inPriceInput: ''
				},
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
				typelist: [{
					name: 1,
					label: '增加库存'
				}, {
					name: 2,
					label: '减少库存'
				}, {
					name: 3,
					label: '重设库存'
				}],
				stockTypelist: [{
					name: 1,
					label: '库存'
				}],
				stockPresale: 0
			}
		},
		methods: {
			init(row) {
				this.queryupdate = JSON.parse(JSON.stringify(row))
				this.tidyshow = true
			},
			tidyclose() {
				this.tidyshow = false
			},
			tidyopen() {
				this.tidyshow = true
			},
			tidycloseA() {
				this.tidyshowA = false
			},
			tidyopenA() {
				this.tidyshowA = true
			},
			tidyconC() {
				this.stockForm.id = this.queryupdate.id
				if (this.queryupdate.type == 1) {
					commodityMerchantSpecsAddStock(this.stockForm).then(res => {
						uni.showToast({
							title: '增加库存成功',
							icon: "none"
						})
						this.$emit('successgetList')
						this.tidyshow = false
					})
				} else if (this.queryupdate.type == 2) {
					commodityMerchantSpecsReduceStock(this.stockForm).then(res => {
						uni.showToast({
							title: '减少库存成功',
							icon: "none"
						})
						this.$emit('successgetList')
						this.tidyshow = false
					})
				} else {
					commodityMerchantSpecsUpdateStock(this.stockForm).then(res => {
						uni.showToast({
							title: '设置成功',
							icon: "none"
						})
						this.$emit('successgetList')
						this.tidyshow = false
					})
				}

			},
			submitStockPersale() {
				this.tidyshowA = true
			},
			tidyconCA() {
				updateStockPresale({
					id: this.queryupdate.id,
					stockPresale: this.stockPresale,
					remark: ''
				}).then(res => {
					if (res.code == 200) {
						uni.showToast({
							title: '设置成功',
							icon: "none"
						})
						this.queryupdate.stockPresale = this.stockPresale
						this.tidyshowA = false
					}
				})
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

	.tidyboxA {
		height: 23vh;
		width: 70vw;
		overflow-y: auto;
		padding: 40rpx 50rpx;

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