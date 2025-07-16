<template>
	<view class="">
		<view class="top-bu">
			<u-button class="normal-btn" type="primary" text="商家筛选" style="width: 30%;margin-top: 30rpx;" @click="fulterClick(1)"
				color='#ff7f00'></u-button>
			<u-button class="normal-btn" type="primary" text="商品筛选" style="width: 30%;margin-top: 30rpx;" @click="fulterClick(2)"
				color='#ff7f00'></u-button>
			<u-button class="normal-btn" type="primary" text="商品状态筛选" style="width: 30%;margin-top: 30rpx;" @click="fulterClick(3)"
				color='#ff7f00'></u-button>
		</view>
		<view style="padding: 20rpx 40rpx;">
			<scroll-view class="scrlistA" scroll-y="true" :show-scrollbar="false" scroll-with-animation
				@scrolltolower="scrolltolowerRightA">
				<view class="allbox" v-for="(item,index) in list" :key="index" style="margin-bottom:30rpx ;">
					<view class="list-item"  @click="arrClick(index,item)">
						<view class="">
							{{'【'+item.commodityName+'】' +item.merchantName }}
						</view>
						<view>
							<u-icon :name="!item.arrFlag?'arrow-down':'arrow-up'" size="20" color="#fff"></u-icon>
						</view>
					</view>

					<view class="list-itema" v-if="item.arrFlag">
						<view class="itema-box">
							<view class="itema-Img">
								<image :src="item.listImg[0]" />
							</view>
							<view class="itema-butts">
								<view class="bu-l" @click="editupdate(item)"
									v-if="item.id && item.readStatus == 1 && checkPermi([halfFlag?'bus:commodityMerchant:edit':'bus:commodityMerchantUser:edit'])">
									编辑
								</view>
								<view class="bu-l" @click="removeCommodity(item)"
									v-if="item.id && item.readStatus == 1 && checkPermi([halfFlag?'bus:commodityMerchant:remove':'bus:commodityMerchantUser:remove'])">
									删除
								</view>
								<view class="bu-l" @click="Synchronize(item)"
									v-if="item.id && item.readStatus == 1 && checkPermi([halfFlag?'bus:commodityMerchant:sync':'bus:commodityMerchantUser:sync'])">
									同步商品
								</view>
								<view style="display: flex;align-items: center;"
									v-if="checkPermi([halfFlag?'bus:commodityMerchant:editLock':'bus:commodityMerchantUser:editLock'])">
									<u-switch v-model="item.locked" asyncChange activeColor="#e52309"
										@change="checkboxChangeitema(item)" size="22"></u-switch>
									锁定
								</view>
							</view>
							<view class="lookspec" @click="specificationsClick(item)">
								查看规格
							</view>
						</view>
						<view class="" style="margin-top: 20rpx;">
							{{item.realyStatus | fliterrealyStatus}}
							<text style="color:red;margin-left: 20rpx;">{{item.statusMessage}}</text>
						</view>
						<view class="itemb-box">
							<view class="commodityName">
								商品名称:{{item.commodityName}}
							</view>
							<view class="" style="margin-left: 20rpx;margin-right: 40rpx;">
								{{item.inStorage==1?'已入库':'未入库'}}
							</view>
							<view class="bu-l" @click="stateClick(item)">
								状态切换
							</view>
						</view>
					</view>

				</view>
				<view class="moret" v-if="mFlag">
					暂无更多
				</view>
			</scroll-view>
		</view>

		<u-popup :show="tidyshow" @close="tidyclose" @open="tidyopen" mode="center" :round="20">
			<view class="tidybox">
				<view class="list-itemb">
					<view class="itemb-img">
						<image
							src="https://img2.baidu.com/it/u=1552106092,2626691830&fm=253&fmt=auto&app=138&f=JPEG?w=583&h=500"
							mode=""></image>
					</view>
					<view class="itemb-title">
						<view class="titlew" style="width: 100%;">
							规格名称:{{spaceinfo.specsName}}
						</view>
						<view class="titlew">
							规格数量单位:{{spaceinfo.unitName}}
						</view>
						<view class="titlew">
							价格(VIP)特:{{spaceinfo.bargainVipPrice}}
						</view>
					</view>

				</view>
				<view class="list-itemb-bu" v-for="(item,index) in this.spaceinfo.list" :key="index">
					<view class="itemb-title">
						<view class="titlew" style="width: 65%;">
							订单号:{{item.childOrderCode}}
						</view>
						<view class="titlew">
							口袋号:{{item.childPocketNumber}}
						</view>
						<view class="titlew" style="width: 65%;">
							备注:<text class="address_tips" v-for="ritem in item.specsRemarkList">{{ritem}}</text>
						</view>
						<view class="titlew">
							数量:{{item.quantity}}
						</view>
						<view class="titlew" style="width: 100%;">
							理货时间:{{item.computeTime}}
						</view>
					</view>
					<view
						style="display: flex;align-items: center;justify-content: space-between;padding: 30rpx 40rpx;">
						<view class="">
							<u-checkbox-group placement="column" @change="checkboxChange">
								<u-checkbox activeColor="#e52309" :customStyle="{marginBottom: '8px'}">
								</u-checkbox>
							</u-checkbox-group>
						</view>
						<view class="bu-list">
							<view class="bu-l">
								理 货
							</view>
							<view class="bu-l">
								作 废
							</view>
						</view>
					</view>
				</view>

			</view>
		</u-popup>
		<u-popup :show="tidyshowA" @close="tidycloseA" @open="tidyopenA" mode="center" :round="20">
			<view class="tidyboxA">
				<h3>{{ddtype==1?'商家筛选':ddtype==2?'商品筛选':'状态筛选'}}</h3>
				<u--form labelPosition="left" :model="query" ref="uForm">
					<view class="" v-if="ddtype==1">
						<u-form-item label="商家归属:" borderBottom @click="sjClick">
							<u--input v-model="query.areaIdName" disabled disabledColor="#ffffff" placeholder="请选择商家归属"
								border="none"></u--input>
							<u-icon slot="right" name="arrow-right"></u-icon>
						</u-form-item>
						<u-form-item label="商家名称:" borderBottom>
							<u--input v-model="query.merchantName" placeholder="请输入商家名称" border="none"></u--input>
						</u-form-item>
					</view>
					<view class="" v-if="ddtype==2">
						<u-form-item label="商品类型:" borderBottom @click="sjClickA(1)">
							<u--input v-model="query.commodityCategoryName" disabled disabledColor="#ffffff"
								placeholder="请选择商品类型" border="none"></u--input>
							<u-icon slot="right" name="arrow-right"></u-icon>
						</u-form-item>
						<u-form-item label="一级分类:" borderBottom @click="sjClickA(2)">
							<u--input v-model="query.commoditySuperiorCategoryName" disabled disabledColor="#ffffff"
								placeholder="请选择一级分类" border="none"></u--input>
							<u-icon slot="right" name="arrow-right"></u-icon>
						</u-form-item>
						<u-form-item label="二级分类:" borderBottom @click="sjClickA(3)">
							<u--input v-model="query.commoditySubordinateCategoryName" disabled disabledColor="#ffffff"
								placeholder="请选择二级分类" border="none"></u--input>
							<u-icon slot="right" name="arrow-right"></u-icon>
						</u-form-item>
						<u-form-item label="商品名称:" borderBottom>
							<u--input v-model="query.commodityName" placeholder="请输入商品名称" border="none"></u--input>
						</u-form-item>
					</view>
					<view class="" v-if="ddtype==3">
						<view class="inp"
							v-if="checkPermi([halfFlag?'bus:commodityMerchant:editInbound':'bus:commodityMerchantUser:editInbound'])">
							是否入库:
							<u-radio-group v-model="query.inStorage" placement="row" style="margin-top: 10rpx;">
								<u-radio :customStyle="{marginBottom: '8px'}" activeColor="#e52309"
									v-for="(item, index) in inStoragelist" :key="index" :label="item.label"
									:name="item.name">
								</u-radio>
							</u-radio-group>
						</view>
						<view class="inp"
							v-if="checkPermi([halfFlag?'bus:commodityMerchant:editShelves':'bus:commodityMerchantUser:editShelves'])">
							是否上架:
							<u-radio-group v-model="query.shelves" placement="row" style="margin-top: 10rpx;">
								<u-radio :customStyle="{marginBottom: '8px'}" activeColor="#e52309"
									v-for="(item, index) in shelveslist" :key="index" :label="item.label"
									:name="item.name">
								</u-radio>
							</u-radio-group>
						</view>
						<view class="inp"
							v-if="checkPermi([halfFlag?'bus:commodityMerchant:editCirculation':'bus:commodityMerchantUser:editCirculation'])">
							是否流转:
							<u-radio-group v-model="query.circulation" placement="row" style="margin-top: 10rpx;">
								<u-radio :customStyle="{marginBottom: '8px'}" activeColor="#e52309"
									v-for="(item, index) in circulationlist" :key="index" :label="item.label"
									:name="item.name">
								</u-radio>
							</u-radio-group>
						</view>
						<view class="inp"
							v-if="checkPermi([halfFlag?'bus:commodityMerchant:editSaleElsewhere':'bus:commodityMerchantUser:editSaleElsewhere'])">
							是否外售:
							<u-radio-group v-model="query.saleElsewhere" placement="row" style="margin-top: 10rpx;">
								<u-radio :customStyle="{marginBottom: '8px'}" activeColor="#e52309"
									v-for="(item, index) in saleElsewherelist" :key="index" :label="item.label"
									:name="item.name">
								</u-radio>
							</u-radio-group>
						</view>
					</view>
					<view class="" style="display: flex;">
						<u-button type="primary" text="查 询" style="width: 30%;margin-top: 30rpx;"
							@click="findquery"></u-button>
						<u-button type="primary" text="重 置" style="width: 30%;margin-top: 30rpx;"
							@click="reset"></u-button>
					</view>
				</u--form>
			</view>
		</u-popup>
		<u-popup :show="tidyshowB" @close="tidycloseB" @open="tidyopenB" mode="center" :round="20">
			<view class="tidyboxB">
				<h4 style="margin-bottom: 10rpx;">理货：商品规格位置输入(可以为空)</h4>
				<u--textarea style="margin-bottom: 30rpx;" v-model="tidyUp.tidyUpRemarkvalue"
					placeholder="请输入放置位置"></u--textarea>
				<view class="subtitle" @click="subClick">
					提交
				</view>
			</view>
		</u-popup>
		<u-popup :show="tidyshowC" @close="tidycloseC" @open="tidyopenC" mode="center" :round="20">
			<view class="tidyboxC">
				<view class="inp">
					商品名称
					<u--input style="margin-top: 10rpx;" v-model="queryupdate.commodityName" placeholder="请输入商品名称"
						border="surround"></u--input>
				</view>
				<view class="inp">
					一级类目
					<u--input style="margin-top: 10rpx;" v-model="queryupdate.commoditySuperiorCategoryName" disabled
						placeholder="请选择一级类目" border="surround"></u--input>
				</view>
				<view class="inp">
					二级类目
					<u--input style="margin-top: 10rpx;" v-model="queryupdate.commoditySubordinateCategoryName" disabled
						placeholder="请选择二级类目" border="surround"></u--input>
				</view>
				<view class="inp">
					商品简介
					<u--textarea style="margin-top: 10rpx;" v-model="queryupdate.commodityIntroduce"
						placeholder="请选择二级类目" border="surround"></u--textarea>
				</view>
				<view class="inp">
					列表图
					<u-upload :fileList="listImg" @afterRead="afterReadlistImg" name="1" @delete="deletePiclistImg"
						:previewFullImage="true" multiple :maxCount="9"></u-upload>
				</view>
				<view class="inp">
					详情图
					<u-upload :fileList="groupImg" @afterRead="afterReadgroupImg" name="1" @delete="deletePicgroupImg"
						:previewFullImage="true" multiple :maxCount="9"></u-upload>
				</view>
				<view class="inp">
					商品详情
					<sp-editor :toolbar-config="{
					          excludeKeys: ['direction', 'date', 'lineHeight', 'letterSpacing', 'listCheck'],
					          iconSize: '18px'
					        }" @init="initEditor" @input="inputOver"></sp-editor>
				</view>
				<view class="inp">
					排序
					<u--input style="margin-top: 10rpx;" v-model="queryupdate.sort" placeholder="请输入商品名称"
						border="surround"></u--input>
				</view>
				<view class="action-btn">
					<button @click="tidyshowC=false" class="login-btn cu-btn block bg-blue lg round">取消</button>
					<button @click="tidyconC" class="login-btn cu-btn block bg-blue lg round">确定</button>
				</view>
			</view>
		</u-popup>
		<u-picker :show="show" ref="uPicker" keyName="label" :defaultIndex="[0]" :loading="loading" :columns="columns"
			@confirm="confirm" @change="changeHandler" @cancel="show=false"></u-picker>
		<u-calendar :show="calendarshow" mode="range" @confirm="calendarconfirm" @close="calendarclose"></u-calendar>
		<stateDialogVue ref="state" @successgetList="successgetList" />
	</view>
</template>

<script>
	import {
		allAreaList,
		getAllStreets,
		levelOneTreeData,
		levelTwoTreeData,
		flevelOneTreeData,
		flevelTwoTreeData,
		apShoppingChildOrderList,
		DetailOneList,
		commodityList,
		DetailTwoList,
		commoditySpecsList,
		compute,
		delivery,
		cance,
	} from "@/api/system/userOrder"
	import {
		commodityMerchantList,
		commodityMerchantUserList,
		syncCommodityPlatformCommodityMerchant,
		removeCommodityMerchant,
		getDicts,
		editLockCommodityMerchant,
		editLockCommodityMerchantUser,
		editCommodityMerchant
	} from "@/api/system/bus"
	import config from '@/config'
	import {
		login
	} from "../../../api/login"
	import {
		uploadImgA,
	} from "@/api/system/userOrder.js"
	import stateDialogVue from "./stateDialog.vue"
	export default {
		data() {
			return {
				list: [],
				checkboxValue: [],
				tidyshow: false,
				tidyshowA: false,
				tidyshowB: false,
				tidyshowC: false,
				type: '',
				query: {
					merchantName: '',
					areaIdList: [],
					areaIdName: '',
					commodityCategoryName: '',
					commodityCategoryType: '',
					commoditySuperiorCategoryName: '',
					commoditySuperiorCategoryId: '',
					commoditySubordinateCategoryName: '',
					commoditySubordinateCategoryId: '',
					commoditySuperiorCategoryNameA: '',
					commoditySuperiorCategoryIdA: '',
					commoditySubordinateCategoryNameA: '',
					commoditySubordinateCategoryIdA: '',
					commodityName: '',
					commodityNameA: '',
					commodityType: '',
					foodName: '',
					startComputeTime: '',
					endComputeTime: '',
					inStorage: '',
					shelves: '',
					circulation: '',
					saleElsewhere: '',
				},
				show: false,
				columns: [],
				loading: false,
				allList: [],
				ddtype: 1,
				changeFlag: false,
				qnum: '',
				orderquery: {
					pageNum: 1,
					pageSize: 15,
					orderType: '',
				},
				orderqueryA: {
					pageNum: 1,
					pageSize: 15,
					orderType: '',
					specsMerchantId: ''
				},
				orderqueryB: {
					pageNum: 1,
					pageSize: 15,
					orderType: '',
					specsMerchantId: '',
					commodityId: ''
				},
				orderqueryC: {
					pageNum: 1,
					pageSize: 15,
					orderType: '',
					specsMerchantId: '',
					commodityId: ''
				},
				spaceinfo: {
					specsName: '',
					unitName: '',
					bargainVipPrice: '',
					list: []
				},
				ntype: '',
				tidyUp: {
					childOrderId: '',
					specsId: '',
					tidyUpRemarkvalue: '',
				},
				calendarTitle: '日期范围',
				calendarshow: false,
				mFlag: false,
				allTotal: 0,
				editorIns: null,
				queryupdate: {

				},
				listImg: [],
				groupImg: [],
				inStoragelist: [{
					name: '',
					label: '全部'
				}, {
					name: 1,
					label: '已入库'
				}, {
					name: 0,
					label: '未入库'
				}],
				shelveslist: [{
					name: '',
					label: '全部'
				}, {
					name: 1,
					label: '上架'
				}, {
					name: 0,
					label: '未上架'
				}],
				circulationlist: [{
					name: '',
					label: '全部'
				}, {
					name: 2,
					label: '可流转'
				}, {
					name: 1,
					label: '不可流转'
				}],
				saleElsewherelist: [{
					name: '',
					label: '全部'
				}, {
					name: 1,
					label: '是'
				}, {
					name: 2,
					label: '否'
				}],
				halfFlag: true
			}
		},
		onLoad(op) {
			if (op.id == 3) {
				this.halfFlag = true
			} else if (op.id == 6) {
				this.halfFlag = false
			}
			uni.setNavigationBarTitle({
				title: op.id == 3 ? '平台商家商品' : '商家商品'
			});
			this.fncapShoppingChildOrderList()
		},
		components: {
			stateDialogVue
		},
		filters: {
			fliterOrderState(val) {
				let str = ''
				if (val == 1) {
					str = '待支付'
				} else if (val == 2) {
					str = '待处理'
				} else if (val == 3) {
					str = '待发货'
				} else if (val == 4) {
					str = '待取货'
				} else if (val == 5) {
					str = '配送中'
				} else if (val == 6) {
					str = '已入库'
				} else if (val == 7) {
					str = '待自提'
				} else if (val == 8) {
					str = '待到家'
				} else if (val == 9) {
					str = '已完成'
				} else if (val == 30) {
					str = '已到货'
				} else if (val == 98) {
					str = '已关闭'
				} else if (val == 99) {
					str = '支付失败'
				}
				return str
			},
			fliterrealyStatus(val) {
				let str = ''
				if (val == 1) {
					str = '出库'
				} else if (val == 2) {
					str = '下架'
				} else if (val == 3) {
					str = '上架'
				} else if (val == 4) {
					str = '流转'
				} else if (val == 5) {
					str = '外售'
				}
				return str
			}
		},
		methods: {
			fncapShoppingChildOrderList() {
				console.log('this.query', this.query);
				let apiquery = {
					...this.query,
					...this.orderquery
				};
				let api = this.halfFlag ? commodityMerchantList : commodityMerchantUserList
				api(apiquery).then(res => {
					if (res.code == 200) {
						res.rows.forEach(item => {
							// JSON.parse(item.thumbnail).forEach(itema => {
							// 	itema = 'https://paysz.hzqiyun.com/prod-api' + itema
							// 	console.log(itema);
							// })
							if (item.thumbnail) {
								item.listImg = JSON.parse(item.thumbnail).map(itema => {
									return config.baseUrl + itema
								})
							}
							if (item.commodityComboImg) {
								item.groupImg = JSON.parse(item.commodityComboImg).map(itema => {
									return config.baseUrl + itema
								})
							}
							item.locked = item.isLocked == 1 ? true : false
							// levelTwoTreeData(item.commoditySuperiorCategoryId).then(ress => {
							// 	if (item.commoditySubordinateCategoryId == ress.value) {
							// 		item.commoditySubordinateCategoryName = ress.label
							// 	}
							// })
							// item.sourceName = this.returnName(this.sourceList, item.source)
							// item.commodityTypeName = this.returnName(this.commodity_typeList, item
							// 	.commodityType)
						})
						this.list = this.list.concat(res.rows)
						console.log('this.list', this.list);
						this.allTotal = res.total
					}
				})
			},
			but(num) {
				this.$tab.navigateTo(
					'/pages/orderProcessingA/index?type=' + num
				);
			},
			arrClick(index, item) {
				console.log('item', item);
				// if (!this.list[index]['arrFlag']) {
				// 	this.orderqueryA.specsMerchantId = item.specsMerchantId
				// 	let api = this.type == 6 || this.type == 3 || this.type == 4 ? DetailOneList : DetailTwoList;
				// 	let apiquery = {
				// 		...this.query,
				// 		...this.orderqueryA
				// 	};
				// 	api(apiquery).then(res => {
				// 		if (res.code == 200) {
				// 			this.$set(this.list[index], 'goodsList', res.rows)
				// 			this.$set(this.list[index], 'allTotal', res.total)

				// 		}
				// 	})
				// }
				this.$set(this.list[index], 'arrFlag', !this.list[index]['arrFlag'])

			},
			arrClickA(index, indexA, item) {
				if (!this.list[index]['goodsList'][indexA]['arrFlag']) {
					this.orderqueryB.specsMerchantId = item.specsMerchantId
					this.orderqueryB.commodityId = item.commodityId
					let apiquery = {
						...this.query,
						...this.orderqueryB
					};
					commodityList(apiquery).then(res => {
						if (res.code == 200) {
							this.$set(this.list[index]['goodsList'][indexA], 'detailList', res.rows)

						}
					})
				}
				this.$set(this.list[index]['goodsList'][indexA], 'arrFlag', !this.list[index]['goodsList'][
					indexA
				][
					'arrFlag'
				])
			},
			checkboxChange(e) {
				console.log(e);
				console.log(this.checkboxValue);
				console.log(this.list);
			},
			listbClick(item) {
				this.orderqueryB.specsMerchantId = item.specsMerchantId
				this.orderqueryB.commodityId = item.commodityId
				this.orderqueryB.specsId = item.specsId
				this.spaceinfo.specsName = item.specsName
				this.spaceinfo.unitName = item.unitName
				this.spaceinfo.bargainVipPrice = item.bargainVipPrice
				let apiquery = {
					...this.query,
					...this.orderqueryB
				};
				commoditySpecsList(apiquery).then(res => {
					console.log('res', res);
					if (res.code == 200) {
						this.spaceinfo.list = res.rows
						this.tidyshow = true
					}
				})

			},
			tidyclose() {
				this.tidyshow = false
			},
			tidycloseA() {
				// this.query = {
				// 	merchantName: '',
				// 	areaIdList: [],
				// 	areaIdName: '',
				// 	commodityCategoryName: '',
				// 	commodityCategoryType: '',
				// 	commoditySuperiorCategoryName: '',
				// 	commoditySuperiorCategoryId: '',
				// 	commoditySubordinateCategoryName: '',
				// 	commoditySubordinateCategoryId: '',
				// 	commoditySuperiorCategoryNameA: '',
				// 	commoditySuperiorCategoryIdA: '',
				// 	commoditySubordinateCategoryNameA: '',
				// 	commoditySubordinateCategoryIdA: '',
				// 	commodityName: '',
				// 	commodityNameA: '',
				// 	commodityType: '',
				// 	foodName: '',
				// 	startComputeTime: '',
				// 	endComputeTime: '',
				// 	inStorage: '',
				// 	shelves: '',
				// 	circulation: '',
				// 	saleElsewhere: '',
				// }
				this.show = false
				this.tidyshowA = false
			},
			tidycloseB() {
				this.tidyshowB = false
			},
			tidyopen() {},
			tidyopenA() {},
			tidyopenB() {},
			todetail(item) {
				console.log(item);
				this.$tab.navigateTo(
					'/pages/orderProcessingA/detail?childOrderId=' + item.childOrderId + '&orderType=' + this
					.orderqueryA.orderType
				);
			},
			fulterClick(ddtype) {
				this.ddtype = ddtype
				if (ddtype == 4) {
					this.calendarshow = true
					return false
				}
				this.qnum = ''
				this.tidyshowA = true

			},
			confirm(value) {
				if (this.changeFlag) {
					this.query.areaIdName = value.value.map(item => item.label).join('/');
					value.value.forEach(item => {
						this.query.areaIdList.push(item.value)
					})
				} else {
					if (this.ntype == 1) {
						this.query.commodityCategoryName = value.value[0].label
						this.query.commodityCategoryType = value.value[0].value
					} else if (this.ntype == 2) {
						this.qnum = value.value[0].value
						this.query.commoditySuperiorCategoryName = value.value[0].label
						this.query.commoditySuperiorCategoryId = value.value[0].value
						this.query.commoditySubordinateCategoryName = ''
						this.query.commoditySubordinateCategoryId = ''
					} else if (this.ntype == 3) {
						this.query.commoditySubordinateCategoryName = value.value[0].label
						this.query.commoditySubordinateCategoryId = value.value[0].value
					} else if (this.ntype == 4) {
						this.qnum = value.value[0].value
						this.query.commoditySuperiorCategoryNameA = value.value[0].label
						this.query.commoditySuperiorCategoryIdA = value.value[0].value
						this.query.commoditySubordinateCategoryNameA = ''
						this.query.commoditySubordinateCategoryIdA = ''
					} else if (this.ntype == 5) {
						this.query.commoditySubordinateCategoryNameA = value.value[0].label
						this.query.commoditySubordinateCategoryIdA = value.value[0].value
					}
				}
				this.show = false
			},
			changeHandler(e) {
				// uni.hideKeyboard();
				const {
					columnIndex,
					index,
					indexs,
					// 微信小程序无法将picker实例传出来，只能通过ref操作
					picker = this.$refs.uPicker
				} = e
				if (this.changeFlag && columnIndex != 3) {
					// 模拟网络请求
					uni.$u.sleep(500).then(() => {
						let list1 = []
						let list2 = []
						let list3 = [{
							label: '全部',
							value: 0
						}]
						this.allList[indexs[0]].children.forEach((itema, indexa) => {
							list1.push({
								label: itema.label,
								value: itema.value,
							})
							if (indexa == indexs[1]) {
								itema.children.forEach((itemb, indexb) => {
									list2.push({
										label: itemb.label,
										value: itemb.value,
									})
									if (indexb == indexs[2]) {
										getAllStreets(itemb.value).then(resa => {
											if (resa.code == 200) {
												resa.data.forEach((itemc,
													indexc) => {
													list3.push({
														label: itemc
															.label,
														value: itemc
															.value,
													})
												})
											}
										})
									}
								})
							}
						})
						this.$refs.uPicker.setColumnValues(1, list1)
						this.$refs.uPicker.setColumnValues(2, list2)
						this.$refs.uPicker.setColumnValues(3, list3)
						this.loading = false
					})
				}
			},
			sjClick() {
				uni.hideKeyboard();
				this.show = true
				this.changeFlag = true
				allAreaList().then(res => {
					if (res.code == 200) {
						this.allList = res.data
						let list0 = []
						let list1 = []
						let list2 = []
						let list3 = [{
							label: '全部',
							value: 0
						}]
						res.data.forEach((item, index) => {
							list0.push({
								label: item.label,
								value: item.value,
							})
							if (index == 0) {
								item.children.forEach((itema, indexa) => {
									list1.push({
										label: itema.label,
										value: itema.value,
									})
									if (indexa == 0) {
										itema.children.forEach((itemb, indexb) => {
											list2.push({
												label: itemb.label,
												value: itemb.value,
											})
											if (indexb == 0) {
												getAllStreets(itemb.value).then(resa => {
													if (resa.code == 200) {
														resa.data.forEach((itemc,
															indexc) => {
															list3.push({
																label: itemc
																	.label,
																value: itemc
																	.value,
															})
														})
													}
												})
											}
										})
									}
								})
							}

						})
						// this.columns[0] = list0
						this.$refs.uPicker.setColumnValues(0, list0)
						this.$refs.uPicker.setColumnValues(1, list1)
						this.$refs.uPicker.setColumnValues(2, list2)
						this.$refs.uPicker.setColumnValues(3, list3)
					}
				})
			},
			sjClickA(ntype) {
				uni.hideKeyboard();
				this.columns = []
				this.ntype = ntype
				this.show = true
				this.changeFlag = false
				if (ntype == 1) {
					let api = 'commodity_type'
					getDicts(api).then(res => {
						console.log('res', res);
						if (res.code == 200) {
							let list0 = []
							res.data.forEach(item => {
								list0.push({
									label: item.dictLabel,
									value: item.dictValue,
								})
							})
							this.$refs.uPicker.setColumnValues(0, list0)
						}
					})
				} else if (ntype == 2) {
					levelOneTreeData().then(res => {
						console.log('res', res);
						if (res.code == 200) {
							let list0 = []
							res.data.forEach(item => {
								list0.push({
									label: item.label,
									value: item.value,
								})
							})
							this.$refs.uPicker.setColumnValues(0, list0)
						}
					})
				} else if (ntype == 3) {
					levelTwoTreeData(this.qnum).then(res => {
						if (res.code == 200) {
							let list0 = []
							res.data.forEach(item => {
								list0.push({
									label: item.label,
									value: item.value,
								})
							})
							this.$refs.uPicker.setColumnValues(0, list0)
						}
					})
				} else if (ntype == 4) {
					flevelOneTreeData().then(res => {
						if (res.code == 200) {
							let list0 = []
							res.data.forEach(item => {
								list0.push({
									label: item.label,
									value: item.value,
								})
							})
							this.$refs.uPicker.setColumnValues(0, list0)
						}
					})
				} else if (ntype == 5) {
					flevelTwoTreeData(this.qnum).then(res => {
						if (res.code == 200) {
							let list0 = []
							res.data.forEach(item => {
								list0.push({
									label: item.label,
									value: item.value,
								})
							})
							this.$refs.uPicker.setColumnValues(0, list0)
						}
					})
				}
			},
			cargoClick(item) {
				// console.log(this.list);
				// const specsIdList = []
				// this.list.forEach(item => {
				// 	item.goodsList.forEach(itema => {
				// 		itema.detailList.forEach(itemb => {
				// 			console.log('itemb', typeof itemb.checkboxValue);
				// 			// console.log('itemb', itemb.checkboxValue.length);
				// 			console.log('itemb', itemb.checkboxValue);
				// 			if (itemb.checkboxValue?.length) {
				// 				specsIdList.push(itemb.specsId)
				// 			}
				// 		})
				// 	})
				// })
				// console.log('specsIdList', specsIdList);
				// this.tidyUp.childOrderId = item.childOrderId
				// this.tidyUp.specsId = item.specsId
				this.tidyshowB = true
			},
			cancelClick(item) {
				console.log(item);
			},
			subClick() {
				compute(this.tidyUp).then(res => {
					console.log('res', res);
				})
			},
			findquery() {
				this.tidyshowA = false
				this.list = []
				this.orderquery.pageNum = 1
				this.fncapShoppingChildOrderList()
			},
			reset() {
				this.query = {
					merchantName: '',
					areaIdList: [],
					areaIdName: '',
					commodityCategoryName: '',
					commodityCategoryType: '',
					commoditySuperiorCategoryName: '',
					commoditySuperiorCategoryId: '',
					commoditySubordinateCategoryName: '',
					commoditySubordinateCategoryId: '',
					commoditySuperiorCategoryNameA: '',
					commoditySuperiorCategoryIdA: '',
					commoditySubordinateCategoryNameA: '',
					commoditySubordinateCategoryIdA: '',
					commodityName: '',
					commodityNameA: '',
					commodityType: '',
					foodName: '',
					startComputeTime: '',
					endComputeTime: '',
					inStorage: '',
					shelves: '',
					circulation: '',
					saleElsewhere: '',
				}
				this.qnum = ''
				this.tidyshowA = false
				this.list = []
				this.orderquery.pageNum = 1
				this.fncapShoppingChildOrderList()
			},
			calendarconfirm(e) {
				console.log(e);
				this.$set(this.query, 'startComputeTime', e[0])
				this.$set(this.query, 'endComputeTime', e[1])
				this.calendarTitle = e[0] + '~' + e[e.length - 1]
				this.calendarshow = false
				this.fncapShoppingChildOrderList()
			},
			calendarclose() {
				this.calendarshow = false
			},
			scrolltolowerRight(index) {
				if (this.list[index].goodsList.length < this.list[index].allTotal) {
					this.orderqueryA.pageNum++
					let api = this.type == 6 || this.type == 3 || this.type == 4 ? DetailOneList : DetailTwoList;
					let apiquery = {
						...this.query,
						...this.orderqueryA
					};
					api(apiquery).then(res => {
						if (res.code == 200) {
							this.$set(this.list[index], 'goodsList', this.list[index].goodsList.concat(res.rows));
						}
					})
				} else {
					this.$set(this.list[index], 'mFlag', true)
				}
			},
			scrolltolowerRightA() {
				if (this.list.length < this.allTotal) {
					this.orderquery.pageNum++
					this.fncapShoppingChildOrderList()
				} else {
					this.mFlag = true
				}
			},
			successgetList() {
				this.list = []
				this.orderquery.orderquery = 1
				this.fncapShoppingChildOrderList()
			},
			Synchronize(item) {
				let that = this
				uni.showModal({
					content: '确认同步商家商品?',
					icon: 'none',
					success(res) {
						if (res.confirm) {
							syncCommodityPlatformCommodityMerchant(item.id).then(res => {
								if (res.code == 200) {
									that.tidyshowC = false
									that.list = []
									that.orderquery.pageNum = 1
									that.fncapShoppingChildOrderList()
									uni.showToast({
										title: '同步成功',
										icon: "none"
									})
								}
							})

						}
					},
				})
			},
			removeCommodity(item) {
				let that = this
				uni.showModal({
					content: '确认该商品?',
					icon: 'none',
					success(res) {
						if (res.confirm) {
							removeCommodityMerchant(item.id).then(res => {
								if (res.code == 200) {
									that.tidyshowC = false
									that.list = []
									that.orderquery.pageNum = 1
									that.fncapShoppingChildOrderList()
									uni.showToast({
										title: '删除成功',
										icon: "none"
									})
								}
							})

						}
					},
				})
			},
			editupdate(item) {
				this.queryupdate = item
				this.listImg = item.listImg ? item.listImg.map((val, index) => {
					return {
						url: val,
						fileName: JSON.parse(item.thumbnail)[index]
					}
				}) : []
				this.groupImg = item.groupImg ? item.groupImg.map((val, index) => {
					return {
						url: val,
						fileName: JSON.parse(item.commodityComboImg)[index]
					}
				}) : []
				this.tidyshowC = true
			},
			deletePiclistImg(event) {
				this['listImg'].splice(event.index, 1);
			},
			deletePicgroupImg(event) {
				this['groupImg'].splice(event.index, 1);
			},
			afterReadlistImg(event) {
				let data = {
					name: 'file',
					filePath: event.file[0].thumb
				}
				this['listImg'].push({
					status: "uploading",
					message: "上传中",
				})
				uploadImgA(data).then(res => {
					console.log('res', res);
					if (res.code == 200) {
						this['listImg'].splice(this['listImg'].length - 1, 1);
						this['listImg'].push({
							url: res.url,
							fileName: res.fileName
						})
					}
				})
			},
			afterReadgroupImg(event) {
				let data = {
					name: 'file',
					filePath: event.file[0].thumb
				}
				this['groupImg'].push({
					status: "uploading",
					message: "上传中",
				})
				uploadImgA(data).then(res => {
					console.log('res', res);
					if (res.code == 200) {
						this['groupImg'].splice(this['groupImg'].length - 1, 1);
						this['groupImg'].push({
							url: res.url,
							fileName: res.fileName
						})
					}
				})
			},
			tidycloseC() {
				this.tidyshowC = false
			},
			tidyopenC() {
				this.tidyshowC = true
			},
			initEditor(editor) {
				this.editorIns = editor // 保存编辑器实例
				this.preRender()
			},
			inputOver(e) {
				// 可以在此处获取到编辑器已编辑的内容
				this.queryupdate.commodityDetails = e.html
			},
			preRender() {
				setTimeout(() => {
					// 异步获取后端数据后，初始化编辑器内容
					this.editorIns.setContents({
						html: this.queryupdate.commodityDetails
					})
				}, 1000)
			},
			checkboxChangeitema(item) {
				let that = this
				uni.showModal({
					content: !item.locked ? '确认锁定' : '确认解锁',
					icon: 'none',
					success(res) {
						if (res.confirm) {
							let eapi = this.halfFlag ? editLockCommodityMerchant : editLockCommodityMerchantUser
							eapi({
								id: item.id,
								isLocked: item.locked ? 0 : 1,
							}).then(res => {
								console.log(res);
								if (res.code == 200) {
									that.list = []
									that.orderquery.pageNum = 1
									that.fncapShoppingChildOrderList()
									uni.showToast({
										title: !item.locked ? '锁定成功' : '解锁成功',
										icon: "none"
									})
								}
							})
						}
					},
				})
			},
			specificationsClick(item) {
				this.$tab.navigateTo(
					'/pages/foundation/merchantproductsA/specificationList?commodityMerchantId=' + item
					.id + '&commodityType=1' + '&commodityName=' + item.commodityName +
					'&isPlant=' + this.halfFlag + '&merchantName=' + item.merchantName
				);
			},
			tidyconC() {
				let that = this
				console.log(11111, this.queryupdate);
				let thumbnail = this.listImg.map(val => {
					return val.fileName
				})
				this.queryupdate.thumbnail = JSON.stringify(thumbnail)
				let commodityComboImg = this.groupImg.map(val => {
					return val.fileName
				})
				this.queryupdate.commodityComboImg = JSON.stringify(commodityComboImg)
				let data = JSON.parse(JSON.stringify(this.queryupdate))
				editCommodityMerchant(data).then(res => {
					if (res.code == 200) {
						that.list = []
						that.orderquery.pageNum = 1
						that.fncapShoppingChildOrderList()
						uni.showToast({
							title: '编辑成功',
							icon: "none"
						})
					}
				})
			},
			stateClick(item) {
				item.isCirculation = item.circulation == 2 ? true : false
				item.isInStorage = item.inStorage == 1 ? true : false
				item.isShelves = item.shelves == 1 ? true : false
				item.isSaleElsewhere = item.saleElsewhere == 0 ? false : true
				this.$refs.state.init(item, true)
			}
		}
	}
</script>

<style lang="scss" scoped>
	.top-bu {
		padding: 0 30rpx;
		display: flex;
		flex-flow: row wrap;
		justify-content: space-between;

	}

	.scrlistA {
		height: calc(100vh - 250rpx);
	}

	.allbox {
		background-color:#e5e0dc;
		border-radius: 15rpx;
		box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.2);
		overflow: hidden;
	}

	.list-item {
		width: 100%;
		min-height: 70rpx;
		// height: auto;
		background-color: #ff8428;
		// border-radius: 20rpx;
		box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.2);
		padding: 10rpx 0rpx;
		display: flex;
		justify-content: space-between;
		color: #fff;
		font-weight: 600;
		font-size: 30rpx;
		padding: 30rpx;
	}

	.list-itema {
		// display: flex;
		// justify-content: space-between;
		// align-items: center;
		width: 100%;
		min-height: 70rpx;
		height: auto;
		font-weight: 500;
		font-size: 26rpx;
		padding: 20rpx 34rpx;
		background-color: #ffffff;
		border: 0.39rem solid #d7d8da;

		.itema-box {
			display: flex;

			.itema-Img {
				width: 200rpx;
				height: 200rpx;

				image {
					width: 100%;
					height: 100%;
				}
			}

			.itema-butts {
				display: flex;
				flex-direction: column;
				justify-content: space-between;
				margin-left: 30rpx;

				.bu-l {
					color: white;
					font-size: 26rpx;
					font-size: 500;
					padding: 15rpx 30rpx;
					background-color: #ff8428;
					border-radius: 30rpx;
					margin-right: 20rpx;
					text-align: center;
					margin-bottom: 20rpx;
				}

			}

			.lookspec {
				color: white;
				height: 200rpx;
				background-color: #ff8428;
				border-radius: 30rpx;
				padding: 0 30rpx;
				line-height: 200rpx;
			}
		}

		.itemb-box {
			// margin-top: 30rpx;
			display: flex;
			align-items: center;

			.commodityName {
				white-space: nowrap;
				overflow: hidden;
				text-overflow: ellipsis;
				width: 280rpx;
			}

			.bu-l {
				color: white;
				font-size: 26rpx;
				font-size: 500;
				padding: 15rpx 30rpx;
				background-color: #ff8428;
				border-radius: 30rpx;
				margin-right: 20rpx;
				text-align: center;
			}
		}
	}

	.scrlist {
		max-height: 75vh;
	}

	.listB {
		background-color: #fff;
		margin-top: 10rpx;
		border-radius: 20rpx;
		color: #727272;
	}

	.moret {
		text-align: center;
		color: #ccc;
		padding-bottom: 20rpx;
		padding-top: 20rpx;
		font-size: 24rpx;
	}

	.list-itemb {
		display: flex;
		justify-content: space-between;
		align-items: center;
		width: 100%;
		min-height: 70rpx;
		height: auto;
		font-size: 26rpx;
		padding: 15rpx 45rpx;

		.itemb-img {
			image {
				width: 170rpx;
				height: 170rpx;
				border-radius: 20rpx;
				margin: 0 15rpx;
				margin-right: 80rpx;
			}
		}

		.itemb-title {
			width: 80%;
			display: flex;
			flex-flow: row wrap;
			justify-content: space-between;

			.titlew {
				margin-top: 10rpx;
				width: 210rpx;
			}
		}
	}

	.list-itemb-bu {
		.itemb-title {
			width: 100%;
			padding: 0 30rpx;
			display: flex;
			flex-flow: row wrap;
			justify-content: space-between;

			.titlew {
				margin-top: 10rpx;
				width: 210rpx;
			}
		}


		.bu-list {
			display: flex;

			.bu-l {
				// text-align: center;
				color: white;
				font-size: 26rpx;
				font-size: 500;
				padding: 15rpx 30rpx;
				background-color: #ff8428;
				border-radius: 20rpx;
				margin-right: 20rpx;
			}
		}
	}

	.nline {
		margin: auto;
		width: 100%;
		height: 1rpx;
		// box-shadow: 0 1rpx 0 #000;
		background-image: repeating-linear-gradient(to right, #D2D2D2, #D2D2D2);
		background-repeat: repeat-x;
		// background-size: 8px 1px;
	}

	.tidybox {
		height: 90vh;
		width: 90vw;
		overflow-y: auto;

	}

	.tidyboxA {
		height: auto;

		width: 70vw;
		overflow-y: auto;
		padding: 40rpx 50rpx;
	}

	.tidyboxB {
		padding: 20rpx 30rpx;
		box-sizing: border-box;
		width: 80vw;
		height: 400rpx;

		.subtitle {
			text-align: center;
			width: 70%;
			height: 70rpx;
			background-color: #ff8428;
			border-radius: 30rpx;
			margin-top: 20rpx;
			color: white;
			font-size: 34rpx;
			line-height: 68rpx;
			font-weight: 600;
			margin: auto;
		}
	}

	.tidyboxC {
		height: 90vh;
		width: 90vw;
		overflow-y: auto;
		padding: 40rpx 50rpx;

		.inp {
			margin-bottom: 30rpx;
		}

		.action-btn {
			display: flex;
			justify-content: space-evenly;
		}
	}

	::v-deep .u-form-item__body__left {
		width: auto !important;
	}

	::v-deep .u-checkbox__icon-wrap--square {
		border-radius: 50%;
	}

	::v-deep .u-checkbox__label--active {
		background-color: green !important;
	}

	::v-deep .u-radio,
	.u-checkbox {
		margin-right: 20rpx;
	}
	
	::v-deep .normal-btn .u-button__text {
		color: #ff8428;
		font-weight: 500;
		font-size: 24rpx;
		/* 减小字体大小 */
		line-height: 1.3;
		padding: 0 10rpx;
	}
	
	::v-deep .normal-btn.u-button {
		background-color: #ffffff;
		border: 1rpx solid #ff8428;
		border-radius: 12rpx;
		box-shadow: 0 6rpx 12rpx rgba(255, 132, 40, 0.15);
		transition: all 0.2s ease;
		height: 80rpx;
		/* 减小按钮高度 */
		display: flex;
		align-items: center;
		justify-content: center;
	
		/* 按钮背景渐变 */
		background-image: linear-gradient(to bottom, #ffffff, #fff8f0);
	
		/* 点击效果 */
		&:active {
			transform: translateY(2rpx);
			box-shadow: 0 3rpx 6rpx rgba(255, 132, 40, 0.2);
			background-color: #fff0e0;
			background-image: none;
		}
	}
</style>