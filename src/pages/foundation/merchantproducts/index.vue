<template>
	<view class="">

		<!-- 	<view class="search">
		<view class="input">
			<text>商户名称</text>
			<u-input placeholder="请输入商户名称" v-model="searchData.merchantName" readonly clearable
				border="bottom"></u-input>
		</view>
		<view class="input">
			<text>商品名称</text>
			<u-input placeholder="请输入商品名称" v-model="searchData.commodityName" clearable border="bottom"></u-input>
		</view>
		<view class="input" @click="commodityClick('splx')">
			<text>商品类型</text>
			<u-input placeholder="请选择商品类型" ref="splx" v-model="searchData.commodityTypeName" clearable border="bottom"></u-input>
		</view>
		<view class="input" @click="commodityClick('flly')">
			<text>分类来源</text>
			<u-input placeholder="请选择分类来源" v-model="searchData.sourceName" clearable border="bottom"></u-input>
		</view>
		<view class="input" @click="commodityClick('ssqjd')">
			<text>省市区街道</text>
			<u-input placeholder="请选择省市区街道" v-model="searchData.areaIdListName" clearable border="bottom"></u-input>
		</view>
		<view class="input" @click="commodityClick('yjlm')">
			<text>一级类目</text>
			<u-input placeholder="请选择一级类目" v-model="searchData.commoditySuperiorCategoryIdName" clearable
				border="bottom"></u-input>
		</view>
		<view class="input" @click="commodityClick('ejlm')">
			<text>二级类目</text>
			<u-input placeholder="请选择二级类目" v-model="searchData.commoditySubordinateCategoryIdName" clearable
				border="bottom"></u-input>
		</view>
		<view class="input" @click="commodityClick('sfsd')">
			<text>是否锁定</text>
			<u-input placeholder="请选择是否锁定" v-model="searchData.isLockedName" clearable border="bottom"></u-input>
		</view>
		<view class="input" @click="commodityClick('sfsj')">
			<text>是否上架</text>
			<u-input placeholder="请选择是否上架" v-model="searchData.shelvesName" clearable border="bottom"></u-input>
		</view>
		<view class="input" @click="commodityClick('sflz')">
			<text>是否流转</text>
			<u-input placeholder="请选择是否流转" v-model="searchData.circulationName" clearable border="bottom"></u-input>
		</view>
		<view class="input" @click="commodityClick('sfrk')">
			<text>是否入库</text>
			<u-input placeholder="请选择是否入库" v-model="searchData.inStorageName" clearable border="bottom"></u-input>
		</view>
		<view class="input" @click="commodityClick('sfws')">
			<text>是否外售</text>
			<u-input placeholder="请选择是否外售" v-model="searchData.saleElsewhereName" clearable border="bottom"></u-input>
		</view>
		<view class="btn">
			<button @click="handleSearch">搜索</button>
			<button @click="handleReset">重置</button>
		</view>
	</view>
	<u-picker :show="showPicker" :columns="columnsList" keyName="name" @confirm="handleConfirm"
		@cancel="handleCancel"></u-picker> -->
		<view class="header">
			<u-tabs :list="headerList" lineWidth="48" lineColor="#fff" :activeStyle="{
		            color: '#fff',
		        }" :inactiveStyle="{
		            color: '#ccc',
		        }" itemStyle="height: 40px;" @click="handleHeader">
			</u-tabs>

		</view>
		<view class="u-page">
			<u-list @scrolltolower="scrolltolower">
				<u-list-item v-for="(item, index) in spList" :key="item.id">
					<view class="allbox" @click="spClick(item)">
						<view class="spbox">
							<view class="spleft">
								<image :src="item.listImg[0]" />
							</view>
							<view class="sright">
								<view class="">
									商品名称:{{item.commodityName}}
								</view>
								<view class="">
									一级类目:{{item.commoditySuperiorCategoryName}}
								</view>
								<view class="">
									二级类目:{{item.commoditySubordinateCategoryName}}
								</view>
								<view class="">
									商品类型:{{item.commodityTypeName}}
								</view>
								<view class="">
									分类来源:{{item.sourceName}}
								</view>
								<view class="">
									站点名称:{{item.siteName}}
								</view>
							</view>

						</view>
						<view class="bubox">
							<u-button type="warning" :plain="true" text="同步商家" style="width: 35%;"
								@click="deleteCommodity(item.id)"></u-button>
							<u-button type="error" :plain="true" text="删除" style="width: 35%;"
								@click="removeCommodity(item.id)"></u-button>
						</view>
					</view>


				</u-list-item>
				<view class="more" v-if="mFlag">
					暂无更多
				</view>
			</u-list>
		</view>
	</view>
</template>

<script>
	import {
		commodityMerchantList,
		levelTwoTreeData,
		syncCommodityPlatformCommodityMerchant,
		removeCommodityMerchant,
		getDicts
	} from "@/api/system/bus"
	import {
		toast
	} from '@/utils/common'
	export default {
		data() {
			return {
				searchData: {
					merchantName: '',
					commodityName: '',
					commodityTypeName: '',
					commodityType: '',
					sourceName: '',
					source: '',
					areaIdListName: '',
					areaIdList: '',
					commoditySuperiorCategoryIdName: '',
					commoditySuperiorCategoryId: '',
					commoditySubordinateCategoryIdName: '',
					commoditySubordinateCategoryId: '',
					isLockedName: '',
					isLocked: '',
					shelvesName: '',
					shelves: '',
					circulationName: '',
					circulation: '',
					inStorageName: '',
					inStorage: '',
					saleElsewhereName: '',
					saleElsewhere: '',
					pageNum: 1,
					pageSize: 10,
					isLocked: ''
				},
				columnsList: [],
				showPicker: false,
				headerList: [{
						id: 1,
						name: "全部",
					},
					{
						id: 2,
						name: "锁定",

					},
					{
						id: 3,
						name: "上架",

					},
					{
						id: 4,
						name: "入库",
					},
					{
						id: 5,
						name: "流转",
					},
					{
						id: 5,
						name: "外售",
					},
				],
				spList: [],
				sourceList: [],
				commodity_typeList: [],
				mFlag: false
			}
		},
		mounted() {
			this.getDicts('source')
			this.getDicts('commodity_type')
			this.getList()
		},
		methods: {
			handleSearch() {},
			handleSearch() {},
			commodityClick() {
				// console.log(this.$refs.splx.onBlur());
				console.log(this.$refs.splx);
				this.showPicker = true
				console.log(1123);
			},
			handleConfirm() {},
			handleCancel() {},
			handleHeader(item) {
				this.searchData.isLocked = ''
				this.searchData.shelves = ''
				this.searchData.circulation = ''
				this.searchData.inStorage = ''
				this.searchData.saleElsewhere = ''
				if (item.id == 2) {
					this.searchData.isLocked = 1
				} else if (item.id == 3) {
					this.searchData.shelves = 1
				} else if (item.id == 4) {
					this.searchData.circulation = 2
				} else if (item.id == 5) {
					this.searchData.inStorage = 1
				} else if (item.id == 6) {
					this.searchData.saleElsewhere = 1
				}
				this.searchData.pageNum = 1
				this.spList = []
				this.getList()
			},
			getList() {
				commodityMerchantList(this.searchData).then(res => {
					if (res.code == 200) {
						res.rows.forEach(item => {
							// JSON.parse(item.thumbnail).forEach(itema => {
							// 	itema = 'https://paysz.hzqiyun.com/prod-api' + itema
							// 	console.log(itema);
							// })
							item.listImg = JSON.parse(item.thumbnail).map(itema => {
								return 'https://paysz.hzqiyun.com/prod-api' + itema
							})
							levelTwoTreeData(item.commoditySuperiorCategoryId).then(ress => {
								if (item.commoditySubordinateCategoryId == ress.value) {
									item.commoditySubordinateCategoryName = ress.label
								}
							})
							item.sourceName = this.returnName(this.sourceList, item.source)
							item.commodityTypeName = this.returnName(this.commodity_typeList, item
								.commodityType)
						})
						console.log('res.rows', res.rows);
						this.spList = this.spList.concat(res.rows)
						this.allTotal = res.total
					}
				})
			},
			returnName(arr, id) {
				const foundItem = arr.find(item => item.dictValue == id);
				if (foundItem) {
					return foundItem.dictLabel;
				}
				return undefined;
			},
			getDicts(type) {
				getDicts(type).then(res => {
					if (res.code == 200) {
						console.log('res.data', res.data);
						this[type + 'List'] = res.data
						console.log('commodity_typeList', this.commodity_typeList);
						console.log('sourceList', this.sourceList);
					}
				})
			},
			scrolltolower() {
				if (this.spList.length >= this.allTotal) {
					this.mFlag = true
				} else {
					this.searchData.pageNum++
					this.getList()
				}
			},
			spClick(item) {
				this.$tab.navigateTo(
					'/pages/foundation/merchantproducts/specificationList' + "?commodityName=" + item.commodityName +
					"&id=" + item.id + '&commodityType=' + item.commodityType
				);
			},
			deleteCommodity(id) {
				event.stopPropagation();
				this.$modal.confirm('确认同步商家商品？').then(() => {
					syncCommodityPlatformCommodityMerchant(id).then(res => {
						toast('同步成功')
						this.searchData.pageNum = 1
						this.spList = []
						this.getList()
					})

				})
			},
			removeCommodity(id) {
				event.stopPropagation();
				this.$modal.confirm('确认删除？').then(() => {
					removeCommodityMerchant(id).then(res => {
						toast('删除成功')
						this.searchData.pageNum = 1
						this.spList = []
						this.getList()
					})

				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.search {
		padding: 10rpx;

		.input {
			display: flex;
			align-items: center;
			margin-bottom: 10rpx;

			text {
				width: 120rpx;
			}
		}

		.btn {
			display: flex;
			justify-content: end;
			margin-top: 20rpx;

			button {
				height: 60rpx;
				line-height: 60rpx;
				padding: 0 16rpx;
				font-size: 28rpx;
				border: 1px solid #000;
				border-radius: 10rpx;
				background: none;
				margin: 0 0 0 40rpx;
			}
		}
	}

	.header {
		background: #000;
	}

	.header ::v-deep .u-tabs__wrapper__nav__item {
		width: 20%;
		height: 60rpx !important;
		padding: 0;
	}

	.header ::v-deep .u-tabs__wrapper__nav__item__text {
		font-size: 24rpx;
	}

	.header ::v-deep .u-badge--not-dot {
		padding: 2rpx 6rpx;
	}

	.header ::v-deep .u-badge--error {
		background: #ff7f00;
		color: #000;
	}

	.u-page {
		height: calc(100vh - 70px);
		overflow-y: auto;
		padding: 10px 20px;

		.allbox {
			height: 250px;
			box-sizing: border-box;
			border: 1px solid black;
			border-radius: 16px;
			padding: 5px 10px;
			margin-bottom: 10px;

			.spbox {
				display: flex;
				align-items: center;

				// flex-direction: row;
				.spleft {
					width: 60%;

					image {
						width: 100%;
						height: 180px;
						border-radius: 20px;
					}
				}

				.sright {}

			}

			.bubox {
				margin-top: 3px;
				display: flex;
				justify-content: space-between;
			}
		}

		.more {
			text-align: center;
			color: #ccc;
			padding-bottom: 20px;
		}
	}
</style>