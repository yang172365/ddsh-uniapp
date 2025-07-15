<template>
	<view class="container">
		<view class="top-bu">
			<u-button class="normal-btn" type="warning" text="商户筛选" style="width: 30%;margin-top: 30rpx;" @click="fulterClick(1)"
				color='#ff7f00'></u-button>
			<u-button v-if="[4, 8, 12].includes(type*1)" class="normal-btn" type="warning" text="小区筛选"
				style="width: 30%;margin-top: 30rpx;" @click="fulterClick(2)" color='#ff7f00'></u-button>
			<u-button color='#ff7f00' v-if="checkPermi(['khfwhxcz']) && [3, 4, 7, 8, 11, 12].includes(type*1)"
				class="normal-btn" type="warning" text="核 销" style="width: 30%;margin-top: 30rpx;" @click="fulterClick(3)"></u-button>
			<orderfilteringbut @findsu="findsu" style="width: 30%;margin-top: 30rpx;" />
			<view style="display: flex;margin-top: 30rpx;" v-if="type>=5 && type<=8">
				<h3 style="margin-right: 20rpx;">全部</h3>
				<u-switch v-model="isSelf" asyncChange activeColor="#e52309" size="22"
					@change="isSelfChange"></u-switch>
				<h3 style="margin-left: 20rpx;">个人</h3>
			</view>
		</view>
		<scroll-view class="listscroll" scroll-y="true" :show-scrollbar="false" scroll-with-animation
			@scrolltolower="scrolltolower">
			<view style="padding: 20rpx 40rpx;">
				<view class="" v-for="(item,index) in list" :key="index" style="margin-bottom:30rpx ;">
					<view class="list-item">
						<view class="itedisbox" @click=" arrClick(index,item)">
							<view class="itedisshu">
								<!-- 客户服务商户名称 -->
							</view>
							<view class="itediselse">
								<view class="itedis">
									<view class="specsMerchantName">
										{{item.merchantName}}
									</view>
									<view class="">
										{{!item.arrFlag?'展开':'收起'}}
									</view>
								</view>
							</view>
						</view>
					</view>
					<scroll-view class="goodscroll" style="padding: 0 10rpx;background-color:#F59A23;" scroll-y="true"
						:show-scrollbar="false" scroll-with-animation @scrolltolower="goodsscrolltolower(index)"
						v-if="item.arrFlag && (type == 1 || type == 5 || type == 9)">
						<view class="" v-for="(itema,indexa) in item.goodsList" v-if="item.arrFlag  " :key="indexa">
							<view class="list-itema" @click="arrClickA(index,indexa,itema)">
								<!-- 		<view class="itedis">
									<view class="specsMerchantName">
										{{itema.specsMerchantName}}
									</view>
									<view>
										<u-icon :name="!itema.arrFlag?'arrow-down':'arrow-up'" size="20"
											color="#000"></u-icon>
									</view>
								</view>
								<view class="dottedline" v-if="!itema.arrFlag"></view> -->
								<view class="itedisbox">
									<view class="itedisshu">
										商户名称
									</view>
									<view class="itediselse">
										<view class="itedis">
											<view class="specsMerchantName">
												{{itema.specsMerchantName}}
											</view>
											<view>
												{{!itema.arrFlag?'展开':'收起'}}
											</view>
										</view>
									</view>
								</view>
							</view>
							<scroll-view class="goodscroll" scroll-y="true" :show-scrollbar="false"
								style="padding: 0 10rpx;background-color:#FFB75E;" scroll-with-animation
								@scrolltolower="goodsscrolltolowerA(index,indexa)" v-if="itema.arrFlag ">
								<view class="lista-arrived" v-for="(itemd,indexd) in itema.reachList" :key="indexd"
									@click="todetail(itemd)">
									<view class="cardtop"></view>
									<view class="reachboxinsidea">
										<view class="infoboxa">
											<view class="info-t">
												<view class="">
													子订单
												</view>
												<view class="">
													{{itemd.childOrderCode}}
												</view>
											</view>
											<view class="info-t">
												<view class="">
													口袋号
												</view>
												<view class="">
													{{itemd.childPocketNumber}}
												</view>
											</view>
											<view class="info-t">
												<view class="">
													{{itemd.merchantOrderState|flitermerchantOrderState}}
												</view>
												<view class="">
												</view>
											</view>
											<view class="info-t">
												<view class="">
													{{itemd.serveType==1?'送货上门':itemd.serveType==2?'门店自提':''}}
												</view>
												<view class="">
												</view>
											</view>
											<view class="info-t">
												<view class="">
													{{itemd.serveType==2?'自提时间':'送货上门时间'}}
												</view>
												<view class="">
													{{itemd.selDay+' ' +itemd.selArrivalTimeSlot}}
												</view>
											</view>
											<view class="info-t" v-if="itemd.serveType==1 && itemd.communityName">
												<view class="">
													小区名称
												</view>
												<view class="">
													{{itemd.communityName}}
												</view>
											</view>
											<view class="info-t"
												v-if="itemd.serveType==1 && itemd.communityBuildingName">
												<view class="">
													楼栋名称
												</view>
												<view class="">
													{{itemd.communityBuildingName}}
												</view>
											</view>
											<view class="info-t" v-if="itemd.serveType==1 && itemd.address">
												<view class="">
													详细地址
												</view>
												<view class="">
													{{itemd.address}}
												</view>
											</view>
										</view>
										<view class="bu-list" v-if="checkPermi(['khfwrkcz'])">
											<view class="bu-l" @click.stop="positionChange(itemd)"
												:style="{backgroundColor:getBackgroundColorA(itemd) }">
												{{'入 库'}}
											</view>
										</view>
									</view>
								</view>
								<view class="moret" v-if="itema.mFlag">
									暂无更多
								</view>
							</scroll-view>
						</view>
						<view class="moret" v-if="item.mFlag">
							暂无更多
						</view>
					</scroll-view>
					<scroll-view class="goodscroll" scroll-y="true" :show-scrollbar="false" scroll-with-animation
						@scrolltolower="goodsscrolltolower(index)"
						v-if="item.arrFlag && (type != 1 && type != 5 && type != 9)">
						<view class="lista-arrived" v-for="(itemd,indexd) in item.goodsList" :key="indexd"
							@click="todetail(itemd)">
							<view class="cardtop"></view>
							<view class="reachboxinsidea">
								<view class="infoboxa">
									<view class="info-t">
										<view class="">
											主订单
										</view>
										<view class="">
											{{itemd.orderCode}}
										</view>
									</view>
									<view class="info-t">
										<view class="">
											口袋号
										</view>
										<view class="">
											{{itemd.pocketNumber}}
										</view>
									</view>
									<view class="info-t">
										<view class="">
											客户名称
										</view>
										<view class="">
											{{itemd.customerName}}
										</view>
									</view>
									<view class="info-t">
										<view class="">
											{{itemd.customServiceState|flitercustomServiceState}}
										</view>
										<view class="">
										</view>
									</view>
									<view class="info-t">
										<view class="">
											{{itemd.serveType==1?'送货上门':itemd.serveType==2?'门店自提':''}}
										</view>
										<view class="">
										</view>
									</view>
									<view class="info-t">
										<view class="">
											{{itemd.serveType==2?'自提时间':'送货上门时间'}}
										</view>
										<view class="">
											{{itemd.selDay+' ' +itemd.selArrivalTimeSlot}}
										</view>
									</view>
									<view class="info-t" v-if="itemd.serveType==1 && itemd.communityName">
										<view class="">
											小区名称
										</view>
										<view class="">
											{{itemd.communityName}}
										</view>
									</view>
									<view class="info-t" v-if="itemd.serveType==1 && itemd.communityBuildingName">
										<view class="">
											楼栋名称
										</view>
										<view class="">
											{{itemd.communityBuildingName}}
										</view>
									</view>
									<view class="info-t" v-if="itemd.serveType==1 && itemd.address">
										<view class="">
											详细地址
										</view>
										<view class="">
											{{itemd.address}}
										</view>
									</view>
								</view>
								<view class="bu-list"
									v-if="checkPermi([type==2 || type==6 || type==10 ?'khfwfj':type!=1 && type!=5 && type!=9 ? 'khfwhxcz':'khfwrkcz'])">
									<view class="bu-l" @click.stop="positionChange(itemd)"
										:style="{backgroundColor:getBackgroundColor(itemd) }">
										{{type==2 || type==6 || type==10 ? '分拣完成': type!=1 && type!=5 && type!=9 ? '核 销':'入库' }}
									</view>
									<view class="bu-l" @click.stop="printMain(itemd)"
										v-if="checkPermi([type==2 || type==6 || type==10 ?'khfwfjdyzdd':'khfwhxdyzdd'])">
										打印主订单
									</view>
								</view>
							</view>
						</view>
						<view class="moret" v-if="item.mFlag">
							暂无更多
						</view>
					</scroll-view>
				</view>
				<view class="moret" v-if="mFlag">
					暂无更多
				</view>
			</view>
		</scroll-view>
		<u-popup :show="tidyshowC" @close="tidycloseC" @open="tidyopenC" mode="center" :round="20">
			<view class="tidyboxA">
				<h3>{{ddtype==1?'商户筛选':'小区筛选'}}</h3>
				<u--form labelPosition="left" :model="query" ref="uForm">
					<view class="" v-if="ddtype==1">
						<u-form-item label="商户名称:" borderBottom>
							<u--input v-model="query.specsMerchantName" disabledColor="#ffffff" placeholder="请输入商户名称"
								border="none"></u--input>
						</u-form-item>
					</view>
					<view class="" v-if="ddtype==2">
						<u-form-item label="小区名称:" borderBottom>
							<u--input v-model="query.communityName" disabledColor="#ffffff" placeholder="请输入小区名称"
								border="none"></u--input>
						</u-form-item>
					</view>
				</u--form>
				<view class="" style="display: flex;margin-bottom: 20rpx;">
					<u-button type="primary" text="查 询" style="width: 30%;margin-top: 30rpx;"
						@click="filterRoute"></u-button>
					<u-button type="primary" text="重 置" style="width: 30%;margin-top: 30rpx;" @click="reset"></u-button>
				</view>
			</view>
		</u-popup>
		<u-popup :show="tidyshowB" @close="tidycloseB" @open="tidyopenB" mode="center" :round="20">
			<view class="tidyboxB">
				<h4 style="margin-bottom: 10rpx;">{{tidyshowFlag?'入库：入库位置(可以为空)':'分拣：客户订单位置(可以为空)'}}</h4>
				<u--textarea style="margin-bottom: 30rpx;" v-model="tidyUp.tidyUpRemarkvalue"
					placeholder="请输入放置位置"></u--textarea>
				<view class="subtitle" @click="subClick">
					提交
				</view>
			</view>
		</u-popup>
		<writeQrDialogVue ref="write" @writesuccress="writesuccress" />
	</view>
</template>

<script>
	import {
		orderTransferMerchantList,
		orderTransferList,
		orderTransferTwoList,
		orderTransferThreeList,
		changeOptPosition,
		customServiceSortingList,
		customServiceSortingTwoList,
		customServiceInStoreTwoList,
		customServiceInStoreThreeList,
		orderInSortingFinished,
		childOrderInStore,
		orderWriteOff,
		printMainOrderNoChildOrder,
		customServiceInStoreOneList,
		customServiceWriteOffOneList,
		customServiceWriteOffTwoList
	} from "@/api/system/userOrder"
	import writeQrDialogVue from "./writeQrDialog.vue"
	import orderfilteringbut from "../orderProcessingA/orderfiltering.vue"
	const d = new Date()
	const year = d.getFullYear()
	let month = d.getMonth() + 1
	month = month < 10 ? `0${month}` : month
	const date = d.getDate()
	export default {
		components: {
			writeQrDialogVue,
			orderfilteringbut
		},
		data() {
			return {
				list: [],
				listA: [],
				checkboxValue: [],
				tidyshow: false,
				tidyshowA: false,
				tidyshowB: false,
				tidyshowC: false,
				tidyshowD: false,
				type: '',
				query: {
					specsMerchantName: '',
					communityName: '',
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
					pageSize: 10,
				},
				orderqueryA: {
					pageNum: 1,
					pageSize: 10,
				},
				orderqueryB: {
					pageNum: 1,
					pageSize: 10,
				},
				orderqueryC: {
					pageNum: 1,
					pageSize: 10,
				},
				orderqueryD: {
					pageNum: 1,
					pageSize: 10,
				},
				orderqueryE: {
					pageNum: 1,
					pageSize: 10,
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
				tidyList: [],
				latitude: '',
				longitude: '',
				isPointDelivery: false,
				selectList: [],
				selectListmFlag: false,
				selectIdlist: [],
				seleFlag: false,
				childOrderId: '',
				batchList: [],
				allTotal: 0,
				mFlag: false,
				childquery: {
					pageNum: 1,
					pageSize: 10,
				},
				shoppingOrderId: '',
				childOrderId: '',
				tidyshowFlag: false,
				isSelf: false,
			}
		},
		filters: {
			flitercustomServiceState(val) {
				let str = ''
				if (val == 1) {
					str = '待支付'
				} else if (val == 2) {
					str = '待入库'
				} else if (val == 20) {
					str = '未全部入库'
				} else if (val == 21) {
					str = '全部入库'
				} else if (val == 3) {
					str = '待自提'
				} else if (val == 4) {
					str = '待到家'
				} else if (val == 5) {
					str = '已完成'
				} else if (val == 6) {
					str = '核销待确认'
				} else if (val == 10) {
					str = '已作废'
				} else if (val == 98) {
					str = '已关闭'
				} else if (val == 99) {
					str = '支付失败'
				}
				return str
			},
			flitermerchantOrderState(val) {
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
				} else if (val == 30) {
					str = '已到货'
				} else if (val == 6) {
					str = '已入库'
				} else if (val == 7) {
					str = '待自提'
				} else if (val == 8) {
					str = '待到家'
				} else if (val == 9) {
					str = '已完成'
				} else if (val == 10) {
					str = '已作废'
				} else if (val == 98) {
					str = '已关闭'
				} else if (val == 99) {
					str = '支付失败'
				}
				return str
			},
		},
		onLoad(op) {
			const type = op.type;
			this.type = op.type;
			let title = '';
			switch (type) {
				case '1':
					title = '入库订单信息';
					break;
				case '2':
					title = '分拣订单信息';
					break;
				case '3':
					title = '到店订单信息';
					break;
				case '4':
					title = '送货到家信息';
					break;
				case '5':
					title = '历史入库信息';
					break;
				case '6':
					title = '历史分拣信息';
					break;
				case '7':
					title = '历史到店订单';
					break;
				case '8':
					title = '历史送货到家';
					break;
				case '9':
					title = '入库';
					break;
				case '10':
					title = '分拣';
					break;
				case '11':
					title = '到店核销';
					break;
				case '12':
					title = '送货到家';
					break;
				default:
					title = '默认标题';
					break;
			}
			if (type >= 1 && type <= 4) {
				this.orderquery.orderType = 2;
				this.orderqueryA.orderType = 2;
				this.orderqueryB.orderType = 2;
			} else if (type >= 5 && type <= 8) {
				this.orderquery.orderType = 3;
				this.orderqueryA.orderType = 3;
				this.orderqueryB.orderType = 3
			} else if (type >= 9 && type <= 12) {
				this.orderquery.orderType = 1;
				this.orderqueryA.orderType = 1;
				this.orderqueryB.orderType = 1
			}
			if ([1, 5, 9].includes(type * 1)) {
				this.orderquery.operateType = 2
				this.orderqueryA.operateType = 2
				this.orderqueryB.operateType = 2
			} else if ([2, 6, 10].includes(type * 1)) {
				this.orderquery.operateType = 1
				this.orderqueryA.operateType = 1
				this.orderqueryB.operateType = 1
			} else if ([3, 4, 7, 8, 11, 12].includes(type * 1)) {
				this.orderquery.operateType = 3
				this.orderqueryA.operateType = 3
				this.orderqueryB.operateType = 3
			}
			if ([4, 8, 12].includes(type * 1)) {
				this.orderquery.serveType = 1
				this.orderqueryA.serveType = 1
				this.orderqueryB.serveType = 1
			} else if ([3, 7, 11].includes(type * 1)) {
				this.orderquery.serveType = 2
				this.orderqueryA.serveType = 2
				this.orderqueryB.serveType = 2
			}
			uni.setNavigationBarTitle({
				title
			});
			console.log('this.orderquery', this.orderquery);
			this.fncapShoppingChildOrderList()
		},
		methods: {
			getBackgroundColor(itemd) {
				if ((this.type == 2 || this.type == 6 || this.type == 10) && itemd.customServiceState != 21) {
					return '#ccc';
				} else if (![1, 2, 5, 6, 9, 10].includes(this.type * 1) && ![3, 4].includes(itemd.customServiceState)) {
					return '#ccc';
				}
				return '';
			},
			getBackgroundColorA(itemd) {
				if (itemd.merchantOrderState != 4 && itemd.merchantOrderState != 30) {
					return '#ccc';
				}
				return '';
			},
			isClickable(itemd) {
				return this.type == 1 || this.type == 5 || this.type == 9 ? this.getBackgroundColorA(itemd) == '#ccc' :
					this.getBackgroundColor(itemd) == '#ccc';
			},
			fncapShoppingChildOrderList() {
				this.orderquery.pageNum = 1
				let query = {
					...this.orderquery,
					...this.query
				}
				let api;
				if ([2, 6, 10].includes(this.type * 1)) {
					api = customServiceSortingList
				} else if ([1, 5, 9].includes(this.type * 1)) {
					api = customServiceInStoreOneList
				} else {
					api = customServiceWriteOffOneList
				}
				api(query).then(res => {
					if (res.code == 200) {
						this.list = res.rows
						this.allTotal = res.total
					}
				})
			},
			arrClick(index, item) {
				if (!this.list[index]['arrFlag']) {
					this.orderqueryA.merchantId = item.merchantId
					this.orderqueryA.pageNum = 1
					let query = {
						...this.orderqueryA,
						...this.query
					}
					let api = this.type == 1 || this.type == 5 || this.type == 9 ? customServiceInStoreTwoList : this
						.type == 2 || this.type == 6 || this.type == 10 ?
						customServiceSortingTwoList : customServiceWriteOffTwoList
					api(query).then(res => {
						if (res.code == 200) {
							this.$set(this.list[index], 'goodsList', res.rows)
							this.$set(this.list[index], 'allTotal', res.total)
						}
					})
				}
				this.$set(this.list[index], 'arrFlag', !this.list[index]['arrFlag'])
			},
			arrClickA(index, indexA, item) {
				if (!this.list[index]['goodsList'][indexA]['arrFlag']) {
					this.orderqueryB.merchantId = item.merchantId
					this.orderqueryB.specsMerchantId = item.specsMerchantId
					let query = {
						...this.orderqueryB,
						...this.query
					}
					customServiceInStoreThreeList(query).then(res => {
						if (res.code == 200) {
							// this.$set(this.list[index]['goodsList'][indexA], 'detailList', res.rows)
							this.$set(this.list[index]['goodsList'][indexA], 'reachList', res.rows)
							this.$set(this.list[index]['goodsList'][indexA], 'allTotal', res.total)
						}
					})
				}
				this.$set(this.list[index]['goodsList'][indexA], 'arrFlag', !this.list[index]['goodsList'][
					indexA
				][
					'arrFlag'
				])
			},
			arrClickB(index, indexA, indexB, item) {
				if (!this.list[index]['goodsList'][indexA]['reachList'][indexB]['arrFlag']) {
					this.orderqueryC.oneId = item.oneId
					this.orderqueryC.twoId = item.twoId
					this.orderqueryC.pickUpMerchantId = item.merchantLineId
					let query = {
						...this.orderqueryC,
						...this.query
					}
					orderTransferThreeList(query).then(res => {
						if (res.code == 200) {
							this.$set(this.list[index]['goodsList'][indexA]['reachList'][indexB], 'reachLista', res
								.rows)
						}
					})
				}
				this.$set(this.list[index]['goodsList'][indexA]['reachList'][indexB], 'arrFlag', !this.list[index][
					'goodsList'
				][
					indexA
				]['reachList'][indexB][
					'arrFlag'
				])
			},
			isSelfChange(e) {
				let that = this
				uni.showModal({
					content: e ? '确认搜索个人' : '确认搜索全部',
					icon: 'none',
					success(res) {
						if (res.confirm) {
							that.isSelf = e
							that.orderquery.isSelf = that.isSelf ? 1 : ''
							that.orderqueryA.isSelf = that.isSelf ? 1 : ''
							that.orderqueryB.isSelf = that.isSelf ? 1 : ''
							that.orderqueryC.isSelf = that.isSelf ? 1 : ''
							that.orderqueryD.isSelf = that.isSelf ? 1 : ''
							that.list = []
							that.orderquery.pageNum = 1
							that.orderqueryA.pageNum = 1
							that.orderqueryB.pageNum = 1
							that.orderqueryC.pageNum = 1
							that.orderqueryD.pageNum = 1
							that.fncapShoppingChildOrderList()
						}
					},
				})
			},
			todetail(item) {
				if (this.type == 1 || this.type == 5 || this.type == 9) {
					this.$tab.navigateTo(
						'/pages/customer/detail?shoppingOrderId=' + item.shoppingOrderId + '&childOrderId=' + item
						.childOrderId + '&selDay=' + item
						.selDay + '&pocketNumber=' + item
						.pocketNumber + '&type=' + this
						.type
					);
				} else {
					this.$tab.navigateTo(
						'/pages/customer/detail?shoppingOrderId=' + item.shoppingOrderId + '&selDay=' + item
						.selDay + '&pocketNumber=' + item
						.pocketNumber + '&type=' + this
						.type
					);
				}
			},
			tidyclose() {
				this.tidyshow = false
			},
			tidycloseA() {
				this.show = false
				this.tidyshowA = false
			},
			tidycloseB() {
				this.tidyshowB = false
				this.tidyUp.tidyUpRemarkvalue = ''
			},
			tidycloseC() {
				this.tidyshowC = false
				this.seleFlag = false
			},
			tidycloseD() {
				this.tidyshowD = false
			},
			tidyopen() {},
			tidyopenA() {},
			tidyopenB() {},
			tidyopenC() {},
			tidyopenD() {},
			fulterClick(ddtype) {
				if (ddtype != 3) {
					this.ddtype = ddtype
					this.qnum = ''
					this.tidyshowC = true
				} else {
					// this.tidyshowA = true
					this.$refs.write.init()
				}
			},
			subClick() {
				let api = this.type == 1 || this.type == 5 || this.type == 9 ? childOrderInStore : orderInSortingFinished
				let query;
				if (this.type == 1 || this.type == 5 || this.type == 9) {
					query = [{
						childOrderId: this.childOrderId,
						optPosition: this.tidyUp.tidyUpRemarkvalue
					}]
				} else {
					query = {
						shoppingOrderId: this.shoppingOrderId,
						optPosition: this.tidyUp.tidyUpRemarkvalue
					}
				}
				api(query).then(res => {
					if (res.code == 200) {
						uni.showToast({
							title: this.type == 1 || this.type == 5 || this.type == 9 ? '入库完成' : '分拣成功',
							icon: "none",
							duration: 3000
						})
						this.tidyshowB = false
						this.tidyUp.tidyUpRemarkvalue = ''
						this.list = []
						this.batchList=[]
						this.orderquery.pageNum = 1
						this.orderqueryA.pageNum = 1
						this.orderqueryB.pageNum = 1
						this.fncapShoppingChildOrderList()
					} else {
						this.tidyshowB = false
						this.tidyUp.tidyUpRemarkvalue = ''
					}
				}).catch(rev => {
					this.tidyshowB = false
					this.tidyUp.tidyUpRemarkvalue = ''
				})
			},
			reset() {
				this.query.specsMerchantName = ''
				this.query.communityName = ''
				this.tidyshowC = false
				this.list = []
				this.orderquery.pageNum = 1
				this.orderqueryA.pageNum = 1
				this.orderqueryB.pageNum = 1
				this.orderqueryC.pageNum = 1
				this.orderqueryD.pageNum = 1
				this.fncapShoppingChildOrderList()
			},
			filterRoute() {
				this.tidyshowC = false
				this.list = []
				this.orderquery.pageNum = 1
				this.orderqueryA.pageNum = 1
				this.orderqueryB.pageNum = 1
				this.orderqueryC.pageNum = 1
				this.orderqueryD.pageNum = 1
				this.fncapShoppingChildOrderList()
				// this.tidyshowC = false
				// this.tidyshowA = true
			},
			handlePhone(val) {
				if (!val.deliveryMerchantPhone) {
					uni.showToast({
						title: '该商户暂无联系方式',
						icon: 'none'
					})
					return
				}
				this.makeCall(val.deliveryMerchantPhone)
			},
			makeCall(phoneNumber) {
				// console.log(phoneNumber)
				plus.android.requestPermissions(
					['android.permission.CALL_PHONE'],
					function(resultObj) {
						let result = 0
						for (let i = 0; i < resultObj.granted.length; i++) {
							let grantedPremission = resultObj.granted[i]
							console.log('已获取权限', grantedPremission)
							result = 1
						}
						for (let i = 0; i < resultObj.deniedPresent.length; i++) {
							let deniedPresentPremission = resultObj.deniedPresent[i]
							console.log('拒绝本次申请的权限', deniedPresentPremission)
							result = 0
						}
						for (let i = 0; i > resultObj.deniedAlways.length; i++) {
							let deniedAlwaysPremission = resultObj.deniedAlways[i]
							console.log('永久拒绝申请的权限', deniedAlwaysPremission)
							result = -1
						}
						if (result == 1) {
							uni.makePhoneCall({
								phoneNumber,
								success: (res) => {
									console.log('拨打电话成功')
								},
								fail: (err) => {
									console.log('拨打电话失败')
								}
							})
						} else {
							uni.showToast({
								icon: 'none',
								title: '您已禁止拨打电话'
							})
						}
					},
					function(err) {
						uni.showToast({
							icon: 'none',
							title: '申请权限错误：' + err.code + " = " + err.message
						})
					}
				)
			},
			handlenavigation(val) {
				console.log(val);
				if (!val.deliveryMerchantLat || !val.deliveryMerchantLng) {
					uni.showToast({
						title: '该商户暂无地址导航',
						icon: 'none'
					})
					return
				}
				uni.openLocation({
					latitude: val.deliveryMerchantLat * 1,
					longitude: val.deliveryMerchantLng * 1,
					scale: 18,
					name: val.merchantName,
					address: val.deliveryMerchantAddress,
					success: () => {
						console.log('地图导航已打开');
					},
					fail: (error) => {
						console.error('打开地图导航失败', error);
					}
				});
			},
			scrolltolower() {
				if (this.type != 100) {
					if (this.list.length < this.allTotal) {
						this.orderquery.pageNum++
						let api = this.type == 4 ? arriveList : awaitingPickupList
						api(this.orderquery).then(res => {
							if (res.code == 200) {
								this.list = this.list.concat(res.rows)
							}
						})
					} else {
						this.mFlag = true
					}
				} else {
					if (this.listA.length < this.allTotal) {
						this.childquery.pageNum++
						arriveFiveList(this.childquery).then(res => {
							if (res.code == 200) {
								this.listA = this.listA.concat(res.rows)
							}
						})
					} else {
						this.mFlag = true
					}
				}
			},
			goodsscrolltolower(index) {
				let debounce
				if (debounce) {
					clearTimeout(debounce);
				}
				debounce = setTimeout(() => {
					if (this.list[index].goodsList.length < this.list[index].allTotal) {
						this.orderqueryA.pageNum++
						let apiquery = {
							...this.query,
							...this.orderqueryA
						};
						customServiceSortingTwoList(apiquery).then(res => {
							if (res.code == 200) {
								this.$set(this.list[index], 'goodsList', this.list[index].goodsList.concat(
									res.rows));
							}
						})
					} else {
						this.$set(this.list[index], 'mFlag', true)
					}
				}, 200);
			},
			goodsscrolltolowerA(index, indexA) {
				let debounce
				if (debounce) {
					clearTimeout(debounce);
				}
				debounce = setTimeout(() => {
					if (this.list[index]['goodsList'][indexA].reachList.length < this.list[index]['goodsList'][
							indexA
						]
						.allTotal) {
						this.orderqueryB.pageNum++
						let apiquery = {
							...this.query,
							...this.orderqueryB
						};
						customServiceInStoreThreeList(apiquery).then(res => {
							if (res.code == 200) {
								this.$set(this.list[index]['goodsList'][indexA], 'reachList', this.list[
									index][
									'goodsList'
								][indexA].reachList.concat(res.rows));
							}
						})
					} else {
						this.$set(this.list[index]['goodsList'][indexA], 'mFlag', true)
					}
				}, 200);
			},
			positionChange(itemd) {
				if (!this.isClickable(itemd)) {
					if (this.type == 2 || this.type == 6 || this.type == 10) {
						this.tidyshowB = true
						this.shoppingOrderId = itemd.id
						this.tidyshowFlag = false
					} else if (this.type == 1 || this.type == 5 || this.type == 9) {
						this.tidyshowB = true
						this.childOrderId = itemd.childOrderId
						this.tidyUp.tidyUpRemarkvalue = itemd.inStoreOptPosition
						this.tidyshowFlag = true
					} else {
						this.$refs.write.init(itemd)
						// this.tidyshowA = true
						// this.Writequery.shoppingOrderId = itemd.id
						// this.Writequery.pocketNumber = itemd.pocketNumber
						// this.Writequery.selDay = itemd.selDay
						// this.defaultDateMultiple = [itemd.selDay]
						// this.Writequery.orderNum = ''
						// this.Writequery.phoneNum = ''
					}
				} else {
					console.log('盒子不可点击');
				}
			},
			writesuccress(data) {
				console.log('data', data);
				orderWriteOff(data).then(res => {
					if (res.code == 200) {
						uni.showToast({
							title: "核销完成",
							icon: "none",
						});
						this.list = []
						this.orderquery.pageNum = 1
						this.orderqueryA.pageNum = 1
						this.orderqueryB.pageNum = 1
						this.fncapShoppingChildOrderList()
					}
				})
			},
			printMain(row) {
				printMainOrderNoChildOrder({
					shoppingOrderId: row.id,
				}).then((res) => {
					if (res.code == 200) {
						uni.showToast({
							title: "打印成功",
							icon: "none",
						})
					}
				});
			},
			findsu(data) {
				this.query = {
					...this.query,
					...data
				}
				this.fncapShoppingChildOrderList()
			}

		}
	}
</script>

<style lang="scss" scoped>
	.container {
		display: flex;
		flex-direction: column;
		height: 93vh;
	}

	.listscroll {
		margin-top: 20rpx;
		// height: calc(100vh - 350rpx);
		flex: 1;
		overflow: auto;
	}

	::v-deep .u-popup {
		flex: 0;
	}

	.goodscroll {
		max-height: calc(80vh);
		overflow: auto;
	}

	.top-bu {
		padding: 0 30rpx;
		display: flex;
		flex-flow: row wrap;
		justify-content: space-between;
		align-items: baseline;

		::v-deep .u-button {
			margin: 0;
		}
		
		::v-deep .normal-btn .u-button__text {
		  color: #ff8428;
		  font-weight: 500;
		  font-size: 24rpx; /* 减小字体大小 */
		  line-height: 1.3;
		  padding: 0 10rpx;
		}
		
		::v-deep .normal-btn.u-button {
		  background-color: #ffffff;
		  border: 1rpx solid #ff8428;
		  border-radius: 12rpx;
		  box-shadow: 0 6rpx 12rpx rgba(255, 132, 40, 0.15);
		  transition: all 0.2s ease;
		  height: 80rpx; /* 减小按钮高度 */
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

		.topscan {
			display: flex;
			align-items: center;

			image {
				width: 50rpx;
				height: 50rpx;
			}
		}
	}

	.list-item {
		width: 100%;
		min-height: 70rpx;
		// height: auto;
		background-color: #ff8428;
		// border-radius: 20rpx;
		box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.2);
		padding: 5px 5px;
		color: black;
		font-weight: 600;
		font-size: 30rpx;
		color: #fff;


		.itedisbox {
			display: flex;
			align-items: center;
			width: 100%;
		}

		// .itedisshu {
		// 	writing-mode: vertical-lr;
		// 	letter-spacing: 8rpx;
		// 	background-color: #ccc;
		// 	width: 80rpx;
		// 	height: 160rpx;
		// 	display: flex;
		// 	align-items: center;
		// 	justify-content: center;
		// 	text-align: center;
		// 	line-height: 1.1;

		// }

		.itediselse {
			width: 100%;
			// padding-left: 25rpx;
		}

		.itedis {
			display: flex;
			justify-content: space-between;
			align-items: center;
			// padding-top: 25rpx;
			// padding-left: 20rpx;
			font-size: 32rpx !important;
			font-weight: bold;
			padding: 0 20rpx;
			font-family:STSong;
			padding: 15px;

			.specsMerchantName {
				margin-left: -8px;
				// width: 70%;
				// white-space: nowrap;
				// overflow: hidden;
				// text-overflow: ellipsis;
			}


		}

	}


	.lista-arrived {
		background-color: #f6f6f6;
		width: 100%;
		min-height: 70rpx;
		height: auto;
		color: #000;
		font-weight: 500;
		font-size: 26rpx;
		padding: 20rpx 20rpx;

		.cardtop {
			width: 100%;
			height: 8rpx;
			background-color: #e2a42b;
		}

		.reachboxinsidea {
			background-color: #ffffff;
			padding: 20rpx 10rpx;

			.infoboxa {
				color: #999;
				font-size: 26rpx;
				font-weight: 500;

				.info-t {
					display: flex;
					justify-content: space-between;
					align-items: center;
					height: 50rpx;

					view {
						height: 50rpx;
						line-height: 50rpx;
					}
				}
			}

			.bu-list {
				padding: 0 25rpx;
				display: flex;
				justify-content: space-between;

				.bu-l {
					// text-align: center;
					color: white;
					font-size: 26rpx;
					font-size: 500;
					padding: 15rpx 30rpx;
					background-color: #ff8428;
					border-radius: 20rpx;
					color: #fff;
				}
			}
		}

	}

	.list-itema {
		background-color: #FFB75E;
		width: 100%;
		min-height: 70rpx;
		height: auto;
		font-weight: 600;
		font-size: 30rpx;
		padding: 20rpx 10rpx;
		// display: flex;

		.itedisbox {
			display: flex;
			align-items: center;
			width: 100%;
		}

		// .itedisshu {
		// 	writing-mode: vertical-rl;
		// 	letter-spacing: 8rpx;
		// 	background-color: #ccc;
		// 	width: 60rpx;
		// 	height: 160rpx;
		// 	display: flex;
		// 	align-items: center;
		// 	justify-content: center;
		// 	text-align: center;
		// 	line-height: 1.5;

		// }
		.itedisshu {
			writing-mode: vertical-rl;
			letter-spacing: 8rpx;
			background-color:#ffffff;
			width: 60rpx;
			height: 160rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			text-align: center;
			line-height: 1.5;
			color: black;
			color:  #ff8428;
			border-radius: 12rpx;
		
		}

		.itediselse {
			width: 100%;
			padding-left: 25rpx;
		}

		.itedis {
			display: flex;
			justify-content: space-between;
			align-items: center;
			font-size: 30rpx;
			// padding: 20rpx 0;

			.specsMerchantName {
				width: 60%;
				// white-space: nowrap;
				// overflow: hidden;
				// text-overflow: ellipsis;
			}
		}
	}

	.reachbox {
		width: 100%;
		min-height: 40rpx;
		height: auto;
		background-color: #fff;
		color: #696969;
		font-weight: 6 00;
		font-size: 26rpx;
		padding: 10rpx 34rpx;

		.reachboxinside {
			background-color: #F5F5F5;
			padding: 20rpx 25rpx;
			border-top: 1px dashed #cbcbcb;

			.itedis {
				display: flex;
				justify-content: space-between;
				align-items: center;
				padding: 20rpx 0;

			}
		}


	}

	.list-arrived {
		background-color: #fff;
		width: 100%;
		min-height: 70rpx;
		height: auto;
		color: #000;
		font-weight: 500;
		font-size: 26rpx;
		padding: 20rpx 50rpx;

		.reachboxinside {
			background-color: #F5F5F5;
			padding: 20rpx 25rpx;
			border-top: 1px dashed #cbcbcb;

			.itedis {
				display: flex;
				justify-content: space-between;
				align-items: center;
				padding: 20rpx 0;

				.specsMerchantName {
					width: 53%;
					// white-space: nowrap;
					// overflow: hidden;
					// text-overflow: ellipsis;
				}

				.contact {
					color: white;
					text-align: center;
					height: 60rpx;
					line-height: 60rpx;
					width: 150rpx;
					background: linear-gradient(45deg, #ff9500, #ffd700);
					border-radius: 30rpx;
				}

				.navig {
					margin-left: 20rpx;
					color: #383838;
					text-align: center;
					height: 60rpx;
					line-height: 60rpx;
					width: 150rpx;
					background: #F5F5F5;
					border-radius: 30rpx;
				}
			}
		}

	}


	.listB {
		background-color: #e4b835;
		margin-top: 20rpx;
		border-radius: 20rpx;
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
				color: #fff;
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

	.listButton {
		position: fixed;
		bottom: 0;
		left: 0;
		width: 100vw;
		height: 120rpx;
		background-color: #fff;
		padding: 0 60rpx;
		display: flex;
		justify-content: space-between;
		align-items: center;

		.bu-l {
			color: white;
			font-size: 26rpx;
			font-size: 500;
			background-color: #e52309;
			border-radius: 30rpx;
			margin-right: 20rpx;
			text-align: center;
			height: 80rpx;
			width: 150rpx;
			line-height: 80rpx;
		}
	}

	.tidybox {
		height: 90vh;
		width: 90vw;
		overflow-y: auto;

	}

	.tidyboxA {
		height: auto;
		max-height: 80vh;
		width: 85vw;
		overflow-y: auto;
		padding: 40rpx 50rpx;
		box-sizing: border-box;

		.moret {
			text-align: center;
			color: #ccc;
			padding-bottom: 20rpx;
			padding-top: 20rpx;
			font-size: 24rpx;
		}

		.routeList {
			margin-top: 20rpx;
			background-color: #fff;
			border-radius: 20rpx;
			box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.2);
			padding: 20rpx 25rpx;
			box-sizing: border-box;
		}

		.scrlistselectList {
			max-height: 50vh;
			height: auto;
			overflow-y: auto;
			padding: 0 10rpx;
			box-sizing: border-box;

			.selectbox {
				padding: 15rpx 20rpx;
				margin-bottom: 20rpx;
				min-height: 240rpx;
				height: auto;
				width: 100%;
				background-color: #f9f9f9;
				box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.2);
				border-radius: 8rpx;

				.vtitle {
					margin: 15rpx 0;
				}
			}
		}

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

	.tidyboxB {
		padding: 20rpx 30rpx;
		box-sizing: border-box;
		width: 80vw;
		height: 400rpx;

		.subtitle {
			text-align: center;
			width: 70%;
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

	// ::v-deep .u-button{
	// 	margin: 0;
	// }
	::v-deep .u-form-item__body__left {
		width: auto !important;
	}
</style>