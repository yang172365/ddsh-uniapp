<template>
	<view class="u-page">
		<view class="pagebox">
			{{commodityName}}--基础价格
			<u-list style="min-height: 240px;height: auto;">
				<u-list-item v-for="(item, index) in baseSpecs" :key="item.id">
					<view class="allbox" @click="spClick(item,1)">
						<view class="spbox">
							<view class="">
								<u-checkbox-group v-model="item.basevalue" placement="column"
									@change="checkboxChange(item,'base')">
									<u-checkbox :customStyle="{marginBottom: '8px'}"
										v-for="(itema, indexa) in checkboxList1" :key="indexa" :name="itema.name">
									</u-checkbox>
								</u-checkbox-group>
							</view>

							<view class="spleft">
								<image :src="item.listImg[0]" />
							</view>
							<view class="sright">
								<view class="">
									规格名称:{{item.specsName}}
								</view>
								<view class="">
									备注:{{item.remark}}
								</view>
								<view class="">
									标签:{{item.info1}}
								</view>
								<view class="">
									规格/单位:{{item.specsNum}}/{{item.unitName}}
								</view>
								<view class="">
									库存:{{item.stock}}
								</view>
								<view class="">
									预售库存:{{item.stockPresale}}
								</view>
								<view class="">
									成本价:{{item.inPrice}}元
								</view>
								<view class="">
									售价:{{item.inPrice}}元
								</view>
								<view class="">
									VIP价:{{item.vipPrice}}元
								</view>
							</view>

						</view>
					</view>
				</u-list-item>
			</u-list>
			{{commodityName}}--销售规格
			<u-list style="min-height: 240px;height: auto;">
				<u-list-item v-for="(item, index) in specsList" :key="item.id">
					<view class="allbox" @click="spClick(item,2)">
						<view class="spbox">
							<view class="">
								<u-checkbox-group v-model="item.specsvalue" placement="column"
									@change="checkboxChange(item,'specs')">
									<u-checkbox :customStyle="{marginBottom: '8px'}"
										v-for="(itema, indexa) in checkboxList1" :key="indexa" :name="itema.name">
									</u-checkbox>
								</u-checkbox-group>
							</view>
							<view class="spleft">
								<image :src="item.listImg[0]" />
							</view>
							<view class="sright">
								<view class="">
									规格名称:{{item.specsName}}
								</view>
								<view class="">
									备注:{{item.remark}}
								</view>
								<view class="">
									标签:{{item.info1}}
								</view>
								<view class="">
									规格/单位:{{item.specsNum}}/{{item.unitName}}
								</view>
								<view class="">
									库存:{{item.stock}}
								</view>
								<view class="">
									预售库存:{{item.stockPresale}}
								</view>
								<view class="">
									成本价:{{item.inPrice}}元
								</view>
								<view class="">
									售价:{{item.inPrice}}元
								</view>
								<view class="">
									VIP价:{{item.vipPrice}}元
								</view>
							</view>

						</view>
					</view>


				</u-list-item>

			</u-list>

		</view>

		<view class="bottbox">
			<u--text :type="index < 5 ?'primary':'warning'"
				:text="index==0?'修改基础数据':index==1?'修改规格信息':index==2?'修改销售方式':index==3?'设置库存':index==4?'设置特价':'删除'"
				v-for="(item,index) in 6" :key="index" @click="textClick(index)"></u--text>
		</view>
		<u-popup :show="xgjcsjshow" @close="xgjcsjshow=false" @open="xgjcsjopen" mode="center" :round="20">
			<view class="tidybox">
				<h3>修改基础数据</h3>
				<view class="">
					<view class="">
						规格类型:{{info.specsType==1?'基础规格':'销售规格'}}
					</view>
					<view class="">
						规格名称: <u-input style="margin-top: 30rpx;" v-model="info.specsName"
							placeholder="请输入规格名称"></u-input>
					</view>
					<view class="">
						规格图:
						<view class="">
							<u-upload :fileList="fileList1" @afterRead="afterRead" name="1" @delete="deletePic"
								:previewFullImage="true" multiple :maxCount="1"></u-upload>
						</view>
					</view>
					<view class="">
						备注:
						<view class="" v-for="(itema,index) in remarkList">
							<view
								style="display: flex;justify-content: space-between;align-items: center;margin-top: 30rpx;">

								<u-input v-model="itema.remark" style="margin-right: 20rpx;"
									placeholder="请输入备注"></u-input>
								<view v-if="index == 0 && info && remarkList && remarkList.length < 5"
									@click="addRemark">
									<svg t="1743213199643" class="icon" viewBox="0 0 1024 1024" version="1.1"
										xmlns="http://www.w3.org/2000/svg" p-id="1457" width="20" height="20">
										<path
											d="M925.696 384q19.456 0 37.376 7.68t30.72 20.48 20.48 30.72 7.68 37.376q0 20.48-7.68 37.888t-20.48 30.208-30.72 20.48-37.376 7.68l-287.744 0 0 287.744q0 20.48-7.68 37.888t-20.48 30.208-30.72 20.48-37.376 7.68q-20.48 0-37.888-7.68t-30.208-20.48-20.48-30.208-7.68-37.888l0-287.744-287.744 0q-20.48 0-37.888-7.68t-30.208-20.48-20.48-30.208-7.68-37.888q0-19.456 7.68-37.376t20.48-30.72 30.208-20.48 37.888-7.68l287.744 0 0-287.744q0-19.456 7.68-37.376t20.48-30.72 30.208-20.48 37.888-7.68q39.936 0 68.096 28.16t28.16 68.096l0 287.744 287.744 0z"
											p-id="1458"></path>
									</svg>
								</view>
								<view v-if="index > 0" @click="deleteRemark(index)">
									<svg t="1743213296456" class="icon" viewBox="0 0 1024 1024" version="1.1"
										xmlns="http://www.w3.org/2000/svg" p-id="2440" width="20" height="20">
										<path
											d="M587.229378 437.990403 580.722174 437.990403 76.975139 437.990403 76.975139 581.918419 580.722174 581.918419 587.229378 581.918419 940.542216 581.918419 940.542216 437.990403Z"
											fill="#272636" p-id="2441"></path>
									</svg>
								</view>
							</view>


						</view>
					</view>
					<view class="">
						标签: <u-input style="margin-top: 30rpx;" v-model="info.info1"
							placeholder='多个标签请用","隔开'></u-input>
					</view>
					<view class="subtitle" @click="subClick">
						确定
					</view>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		getInfoByCommodityMerchantId,
	} from "@/api/system/bus"
	import {
		uploadImgA,
	} from "@/api/system/userOrder.js"
	import {
		toast
	} from '@/utils/common'
	import {
		getToken
	} from '@/utils/auth'
	export default {
		data() {
			return {
				commodityName: "",
				commodityType: "",
				commodityMerchantId: '',
				baseSpecs: [],
				specsList: [],
				checkboxList1: [{
						name: '1',
					},

				],
				xgjcsjshow: false,
				info: {},
				fileList1: [],
				remarkList: []

			}
		},
		onLoad(options) {
			this.commodityName = options.commodityName
			this.commodityType = options.commodityType
			this.commodityMerchantId = options.id
			let data = `${this.commodityType}/${this.commodityMerchantId}`
			getInfoByCommodityMerchantId(data).then(res => {
				if (res.code == 200) {
					this.baseSpecs.push(res.data.baseSpecs)
					this.baseSpecs.forEach(item => {
						item.listImg = JSON.parse(item.thumbnail).map(itema => {
							return 'https://paysz.hzqiyun.com/prod-api' + itema
						})
						// item.basevalue=''
					})
					this.specsList = res.data.specsList
					this.specsList.forEach(item => {
						item.listImg = JSON.parse(item.thumbnail).map(itema => {
							return 'https://paysz.hzqiyun.com/prod-api' + itema
						})
						// item.specsvalue=''
					})
					console.log('baseSpecs', this.baseSpecs);
				}
			})
		},
		mounted() {
			uni.$on('refreshPreviousPage', (data) => {
				this.refreshPage(data);
			});
		},
		methods: {
			refreshPage(data) {
				// console.log(data.data);
				this.fileList1.push({
					url: 'https://paysz.hzqiyun.com/prod-api' + data.data.fileName
				})
			},
			spClick(item, type) {
				this.$tab.navigateTo(
					'/pages/foundation/merchantproducts/productspecifications' + "?commodityName=" + this
					.commodityName +
					"&id=" + item.id + "&type=" + type
				);
			},
			textClick(index) {
				console.log(index);
				let baseFlag = this.baseSpecs.every((item) => item && item.basevalue && item.basevalue.length === 0)
				let specsFlag = this.specsList.every((item) => item && item.specsvalue && item.specsvalue.length === 0)
				if (baseFlag == specsFlag) {
					uni.showToast({
						title: '请选择一条数据'
					})
					return
				}
				// const filteredSpecs = ingoList.filter(item => item && (item.basevalue || item.specsvalue) && (item.basevalue.length || item.specsvalue.length ));
				let filteredSpecs = []
				if (baseFlag) {
					filteredSpecs = this.specsList.filter(item => item && item.specsvalue && item.specsvalue.length == 1);
				} else {
					filteredSpecs = this.baseSpecs.filter(item => item && item.basevalue && item.basevalue.length == 1);
				}
				let filterList = filteredSpecs[0];
				this.info = filterList
				this.info.listImg = JSON.parse(this.info.thumbnail).map(
					itema => {
						return 'https://paysz.hzqiyun.com/prod-api' + itema
					})
				console.log(this.info);
				console.log(this.info.fileList1);
				// this.info.fileList1 = []

				this.info.listImg.forEach(item => {
					this.fileList1.push({
						url: item,
					})
				})
				this.remarkList = this.info.remark ? this.info.remark.split('，').map(item => {
					return {
						remark: item
					}
				}) : []
				this.xgjcsjshow = true
			},
			xgjcsjopen() {

			},
			afterRead(event) {
				console.log('event', event);
				uni.navigateTo({
					url: '/pages/mine/avatar/indexA?img=' + event.file[0].url
				})

			},
			addRemark() {
				this.remarkList.push({
					remark: ''
				})
			},
			deleteRemark(index) {
				// console.log(465456);
				this.remarkList.splice(index, 1)
			},
			deletePic(event) {
				// uni.navigateTo({
				// 	url:'pages/mine/avatar/index'
				// })
				this.fileList1 = []
			},
			subClick() {

			},
			checkboxChange(item, type) {
				this.baseSpecs.forEach(item => {
					this.$set(item, 'basevalue', [])
				})
				this.specsList.forEach(item => {
					this.$set(item, 'specsvalue', [])
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.u-page {
		.pagebox {
			padding: 10px 20px;
			height: calc(100vh - 110px);
			overflow-y: auto;

			.allbox {
				min-height: 210px;
				box-sizing: border-box;
				border: 1px solid black;
				border-radius: 16px;
				padding: 5px 10px;
				margin-bottom: 10px;
				margin-top: 10px;

				.spbox {
					display: flex;
					align-items: center;

					// flex-direction: row;
					.spleft {
						width: 60%;
						margin-right: 10px;

						image {
							width: 100%;
							height: 180px;
							border-radius: 20px;
						}
					}

					.sright {
						width: 35%;
					}

				}

				.bubox {
					margin-top: 3px;
					display: flex;
					justify-content: space-between;
				}
			}

		}

		.bottbox {
			width: 100%;
			height: 60px;
			background: #fff;
			position: absolute;
			bottom: 0;
			display: flex;
			flex-flow: row wrap;
			justify-content: space-between;
			padding: 5px 10px;

			.u-text {
				width: 30%;
				flex: none;
			}
		}


	}

	.tidybox {
		width: 80vw;
		height: 80vh;
		padding: 20rpx 40rpx;
		box-sizing: border-box;
		overflow-y: auto;

		.subtitle {
			text-align: center;
			width: 30%;
			height: 70rpx;
			background-color: #ff5918;
			border-radius: 30rpx;
			margin-top: 20rpx;
			color: white;
			font-size: 34rpx;
			line-height: 68rpx;
			font-weight: 600;
			float: right;
			// margin: auto;
		}
	}
</style>