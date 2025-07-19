<template>
	<view class="container">
		<view class="top-bu" v-if="type!=100">
			<u-button class="normal-btn" type="warning" text="配送商户筛选" style="width: 30%;margin-top: 30rpx;"
				@click="fulterClick(1)" color='#ff7f00'></u-button>
			<orderfilteringbut @findsu="findsu" style="width: 30%;margin-top: 30rpx;" />
			<view style="display: flex;margin-top: 30rpx;" v-if="type==2">
				<h3 :class="{'active-text':!isSelf }" style="margin-right: 20rpx;">全部
				<span v-if="!isSelf" class="underline-animation"></span>
				</h3>
				<u-switch v-model="isSelf" asyncChange activeColor="#e52309" size="22"
					@change="isSelfChange"></u-switch>
				<h3 :class="{'active-text': isSelf }" style="margin-left: 20rpx;">个人
				<span v-if="isSelf" class="underline-animation"></span>
				</h3>
			</view>
		</view>
		<scroll-view class="listscroll" scroll-y="true" :show-scrollbar="false" scroll-with-animation
			@scrolltolower="scrolltolower">
			<view style="padding: 20rpx 40rpx;">
				<view class="" v-for="(item,index) in list" :key="index" style="margin-bottom:30rpx ;">
					<view class="list-item">
						<view class="itedisbox" @click="arrClick(index,item)">
							<view class="itediselse">
								<view class="itedis">
									<view class="specsMerchantName">
										{{item.orderMerchantName}}
									</view>
									<view class="" style="color: #fff;" v-if="item.orderCount">
										共{{item.orderCount}}单
									</view>
								</view>
								<view class="itedisa">
									<view>
										{{!item.arrFlag?'展开':'收起'}}
									</view>
								</view>
							</view>
						</view>
					</view>
					<view class="" style="padding: 0 10rpx;background-color:#F59A23;"
						v-for="(itema,indexa) in item.goodsList" v-if="item.arrFlag  " :key="indexa">
						<view class="list-itema" @click=" arrClickA(index,indexa,itema)">
							<view class="itedisbox">
								<view class="itediselse">
									<view class="itedis">
										<view class="specsMerchantName">
											{{itema.deliveryMerchantName}}
										</view>
										<view class="" style="color: #fff;" v-if="itema.orderCount">
											共{{itema.orderCount}}单
										</view>
									</view>
									<view class="itedis">
										<view class="specsMerchantName">
											{{itema.deliveryMerchantAddress}}
										</view>
										<view class="itedisicon"
											@click.stop="handlenavigation(itema.deliveryMerchantLat,itema.deliveryMerchantLng,itema.deliveryMerchantName,itema.deliveryMerchantAddress)">
											<image src="/static/images/naviga.png" mode=""></image>
										</view>
										<view class="itedisicon" @click.stop="handlePhone(itema.deliveryMerchantPhone)">
											<image src="/static/images/contact.png" mode=""></image>
										</view>
										<view>
											{{!itema.arrFlag?'展开':'收起'}}
										</view>
									</view>
								</view>
							</view>
						</view>
						<view class="" style="padding: 0 10rpx;background-color:#FFB75E;">
							<view class="list-arrived" v-for="(itemc,indexc) in itema.reachList" v-if="itema.arrFlag"
								:key="indexc" @click.stop=" arrClickB(index,indexa,indexc,itemc)">
								<view class="itedisbox">
									<view class="reachboxinside">
										<view class="itedis">
											<view class="specsMerchantName" style="width: 70%;">
												{{itemc.deliveryMerchantName || itemc.pickUpMerchantName}}
											</view>
											<view class="" style="color: #000;" v-if="itemc.orderCount">
												共{{itemc.orderCount}}单
											</view>
										</view>
										<view class="itedis">
											<view class="specsMerchantName" style="width: 70%;">
												{{itemc.deliveryMerchantAddress || itemc.pickUpMerchantAddress}}
											</view>
											<view class="itedisicon"
												@click.stop="handlenavigation(type!=100? (type!=4? itemc.endMerchantLat:itemc.merchantLat):(stype==1? itemc.endMerchantLat:itemc.merchantLat),type!=100? (type!=4? itemc.endMerchantLng:itemc.merchantLng):(stype==1? itemc.endMerchantLng:itemc.merchantLng),type!=100? (type!=4? itemc.endMerchantName:itemc.merchantName):(stype==1? itemc.endMerchantName:itemc.merchantName),type!=100? (type!=4? itemc.endMerchantAddress:itemc.merchantAddress):(stype==1? itemc.endMerchantAddress:itemc.merchantAddress))">
												<image src="/static/images/naviga.png" mode=""></image>
											</view>
											<view class="itedisicon"
												@click.stop="handlePhone(type!=100? (type!=4? itemc.endMerchantPhone:itemc.merchantPhone):(stype==1? itemc.endMerchantPhone:itemc.merchantPhone))">
												<image src="/static/images/contact.png" mode=""></image>
											</view>
											<view>
												{{!itemc.arrFlag?'展开':'收起'}}
											</view>
										</view>
									</view>
								</view>

								<scroll-view class="reachListaascroll" scroll-y="true" :show-scrollbar="false"
									scroll-with-animation v-if="itemc.arrFlag"
									@scrolltolower="scrolltolowerreachListaa(index,indexa,indexc)">
									<view class="lista-arrived" v-for="(itemd,indexd) in itemc.reachLista" :key="indexd"
										@click.stop="todetail(itemd)">
										<view class="cardtop"></view>
										<view class="reachboxinsidea">
											<view class="infoboxa">
												<view class="info-t"
													style="color: #000;font-size: 32rpx;font-weight: 600;">
													<view class="">
														{{itemd.merchantOrderState|flitermerchantOrderState}}
													</view>
													<view class="">
													</view>
												</view>
												<view class="info-t">
													<view class="">
														商家商户名称
													</view>
													<view class="">
														{{itemd.merchantName}}
													</view>
												</view>
												<view class="info-t">
													<view class="">
														订单号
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
														位置
													</view>
													<view class="">
														{{itemd.nextOptPosition}}
													</view>
												</view>
												<view class="info-t">
													<view class="">
														发货时间
													</view>
													<view class="">
														{{itemd.deliveryTime}}
													</view>
												</view>
												<view class="info-t" v-if="itemd.realDeliveryTime">
													<view class="">
														实际发货时间
													</view>
													<view class="">
														{{itemd.realDeliveryTime}}
													</view>
												</view>
												<view class="info-t" v-if="itemd.useTimeMinutes">
													<view class="">
														配送时长
													</view>
													<view class="">
														{{itemd.useTimeMinutes}}分钟
													</view>
												</view>
												<view class="info-t">
													<view class="">
														到货时间
													</view>
													<view class="">
														{{itemd.arriveTime}}
													</view>
												</view>
												<view class="info-t" v-if="itemd.realArriveTime">
													<view class="">
														实际到货时间
													</view>
													<view class="">
														{{itemd.realArriveTime}}
													</view>
												</view>
											</view>
											<view class="bu-list" v-if="checkPermi(['shddzzwzqh','shddzzdhcz'])">
												<u-checkbox-group v-model="itemd.checkboxValue" placement="column"
													v-if="type!=100 && type!=3" @change="checkboxChange">
													<u-checkbox activeColor="#e52309"
														:customStyle="{marginBottom: '8px'}">
													</u-checkbox>
												</u-checkbox-group>
												<view style="display: flex;align-items: center;">
													<view class="bu-l" @click.stop="fncgetMerchantLineDetail(itemd)">
														查看配送信息
													</view>
													<view class="bu-l" @click.stop="positionChange(itemd,false)"
														v-if="checkPermi(['shddzzwzqh']) && type==4" style="margin-left: 10rpx;">
														位置切换
													</view>
													<view class="bu-l" @click.stop="positionChange(itemd,true)"
														v-if="checkPermi(['shddzzdhcz']) && type==3" style="margin-left: 10rpx;">
														确认到货
													</view>
												</view>
											</view>
										</view>
									</view>
									<view class="moret" v-if="itemc.mFlag">
										暂无更多
									</view>
								</scroll-view>
							</view>
						</view>
					</view>
				</view>
				<view class="moret" v-if="mFlag">
					暂无更多
				</view>
			</view>
		</scroll-view>
		<view class="listButton" v-if="checkPermi(['shddzzdhcz']) && batchList.length">
			<view class="bu-l" @click="positionChange(null,true)">
				批量到货
			</view>
		</view>
		<u-popup :show="tidyshowA" @close="tidycloseA" @open="tidyopenA" mode="center" :round="20">
			<view class="tidyboxA">
				<h3>配送商户筛选</h3>
				<u--form labelPosition="left" :model="query" ref="uForm">
					<view class="">
						<u-form-item label="商户名称:" borderBottom>
							<u--input v-model="query.deliveryMerchantName" disabledColor="#ffffff"
								placeholder="请输入配送商户名称" border="none"></u--input>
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
				<h4 style="margin-bottom: 10rpx;">{{!arrivedFlag?'位置切换：位置输入(可以为空)':'到货位置：位置输入(可以为空)'}}</h4>
				<u--textarea style="margin-bottom: 30rpx;" v-model="tidyUp.tidyUpRemarkvalue"
					placeholder="请输入放置位置"></u--textarea>
				<view class="subtitle" @click="subClick">
					提交
				</view>
			</view>
		</u-popup>
		<u-popup :show="tidyshowC" @close="tidycloseC" @open="tidyopenC" mode="center" :round="20">
			<view class="tidyboxC">
				<view class="resMsgscroll">
					<view v-for="(item,index) in resMsg" :key="index" class="resMsgbox"
						:style="{border:item.merchantLineId==rmerchantLineId?'1px solid red':''}">
						<view v-for="(itema,indexa) in item.line" :key="indexa"
							:style="{ color: itema.status  ? '#17a2b8' : '' }">
							<view class="valbox">
								<view class="">
									{{itema.val}}
									<span class="" v-if="item.merchantLineId==rmerchantLineId && itema.status">
										(当前位置)
									</span>
								</view>
								<view class="valImg" v-if="item.merchantLineId==rmerchantLineId && itema.status">
									<image src="/static/images/dqwz.png" mode=""></image>
								</view>
							</view>
							<view class="dottedline" v-if="itema.status">
							</view>
						</view>
					</view>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		orderTransferMerchantList,
		orderTransferList,
		orderTransferTwoList,
		orderTransferThreeList,
		changeOptPosition,
		confirmArrivalGoods,
		getMerchantLineDetail
	} from "@/api/system/userOrder"
	import orderfilteringbut from "../orderProcessingA/orderfiltering.vue"
	export default {
		components: {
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
					deliveryMerchantName: '',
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
					orderType: '',
					lat: '',
					lng: '',
				},
				orderqueryA: {
					pageNum: 1,
					pageSize: 10,
					orderType: '',
					startNodeId: '',
					lat: '',
					lng: '',
				},
				orderqueryB: {
					pageNum: 1,
					pageSize: 10,
					orderType: '',
					startNodeId: '',
					startMerchantId: '',
					lat: '',
					lng: '',
				},
				orderqueryC: {
					pageNum: 1,
					pageSize: 10,
					orderType: '',
					startNodeId: '',
					startMerchantId: '',
					endNodeId: '',
					lat: '',
					lng: '',
				},
				childquery: {
					pageNum: 1,
					pageSize: 10,
				},
				orderqueryD: {
					pageNum: 1,
					pageSize: 10,
					orderType: '',
					startNodeId: '',
					startMerchantId: '',
					endNodeId: '',
					endMerchantId: '',
					lat: '',
					lng: '',
				},
				orderqueryE: {
					pageNum: 1,
					pageSize: 10,
					keyword: '',
					lat: '',
					lng: '',
					type: 1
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
					pageSize: 20,
				},
				stype: '',
				merchantLineIdList: [],
				merchantLineId: '',
				arrivedFlag: false,
				isSelf: false,
				itemdFlag: false,
				resMsg: '',
				rmerchantLineId: ''
			}
		},
		onLoad(op) {
			const type = op.type;
			this.type = op.type;
			let title = '';
			switch (type) {
				case '1':
					title = '中转订单信息查看';
					break;
				case '2':
					title = '历史中转订单信息查看';
					break;
				case '3':
					title = '订单中转(到货)';
					break;
				case '4':
					title = '订单中转(发货)';
					break;
				case '100':
					title = '中转信息';
					break;
				default:
					title = '默认标题';
					break;
			}
			if (type == 3) {
				this.orderquery.orderType = 1
				this.orderqueryA.orderType = 1
				this.orderqueryB.orderType = 1
				this.orderqueryC.orderType = 1
				this.orderqueryD.orderType = 1
			} else if (type == 1) {
				this.orderquery.orderType = 2
				this.orderqueryA.orderType = 2
				this.orderqueryB.orderType = 2
				this.orderqueryC.orderType = 2
				this.orderqueryD.orderType = 2
			} else if (type == 2) {
				this.orderquery.orderType = 3
				this.orderqueryA.orderType = 3
				this.orderqueryB.orderType = 3
				this.orderqueryC.orderType = 3
				this.orderqueryD.orderType = 3
			} else if (type == 4) {
				this.orderquery.orderType = 4
				this.orderqueryA.orderType = 4
				this.orderqueryB.orderType = 4
				this.orderqueryC.orderType = 4
				this.orderqueryD.orderType = 4
			}
			uni.setNavigationBarTitle({
				title
			});
			if (this.type == 100) {
				this.childOrderId = op.childOrderId
				this.fncarriveFiveList()
			} else {
				this.fncapShoppingChildOrderList()
			}
		},
		filters: {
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
		methods: {
			fncapShoppingChildOrderList() {
				this.orderquery.pageNum = 1
				let query = {
					...this.orderquery,
					...this.query
				}
				orderTransferMerchantList(query).then(res => {
					if (res.code == 200) {
						this.list = res.rows
						this.allTotal = res.total
					}
				})
			},
			fncarriveFiveList() {
				this.childquery.childOrderId = this.childOrderId
				this.childquery.pageNum = 1
				orderTransferThreeList(this.childquery).then(res => {
					if (res.code == 200) {
						let list = []
						res.rows.forEach(item => {
							list.push({
								orderMerchantName: item.orderMerchantName,
								arrFlag: true,
								orderMerchantLat: item.orderMerchantLat,
								orderMerchantLng: item.orderMerchantLng,
								orderMerchantAddress: item.orderMerchantAddress,
								orderMerchantPhone: item.orderMerchantPhone,
								goodsList: [{
									arrFlag: true,
									deliveryMerchantName: item.deliveryMerchantName,
									deliveryMerchantPhone: item.deliveryMerchantPhone,
									deliveryMerchantLat: item.deliveryMerchantLat,
									deliveryMerchantLng: item.deliveryMerchantLng,
									deliveryMerchantAddress: item.deliveryMerchantAddress,
									reachList: [{
										arrFlag: true,
										pickUpMerchantName: item.pickUpMerchantName,
										pickUpMerchantPhone: item.pickUpMerchantPhone,
										pickUpMerchantLat: item.pickUpMerchantLat,
										pickUpMerchantLng: item.pickUpMerchantLng,
										pickUpMerchantAddress: item.pickUpMerchantAddress,
										reachLista: [item]
									}]
								}]
							})
						})
						this.allTotal = res.total
						this.list = list
					}
				})
			},
			arrClick(index, item) {
				if (this.type != 100 && !this.list[index]['arrFlag']) {
					this.orderqueryA.pageNum = 1
					this.orderqueryA.oneId = item.orderMerchantId
					let query = {
						...this.orderqueryA,
						...this.query
					}
					orderTransferList(query).then(res => {
						if (res.code == 200) {
							this.$set(this.list[index], 'goodsList', res.rows)
						}
					})
				}
				this.$set(this.list[index], 'arrFlag', !this.list[index]['arrFlag'])
			},
			arrClickA(index, indexA, item) {
				if (this.type != 100 && !this.list[index]['goodsList'][indexA]['arrFlag']) {
					this.orderqueryB.pageNum = 1
					this.orderqueryB.oneId = item.oneId
					this.orderqueryB.twoId = item.deliveryMerchantId
					let query = {
						...this.orderqueryB,
						...this.query
					}
					orderTransferTwoList(query).then(res => {
						if (res.code == 200) {
							this.$set(this.list[index]['goodsList'][indexA], 'reachList', res.rows)
						}
					})
				}
				this.$set(this.list[index]['goodsList'][indexA], 'arrFlag', !this.list[index]['goodsList'][indexA]['arrFlag'])
			},
			arrClickB(index, indexA, indexB, item) {
				if (this.type != 100 && !this.list[index]['goodsList'][indexA]['reachList'][indexB]['arrFlag']) {
					this.orderqueryC.pageNum = 1
					this.orderqueryC.oneId = item.oneId
					this.orderqueryC.twoId = item.twoId
					this.orderqueryC.pickUpMerchantId = item.merchantLineId
					let query = {
						...this.orderqueryC,
						...this.query
					}
					orderTransferThreeList(query).then(res => {
						if (res.code == 200) {
							this.$set(this.list[index]['goodsList'][indexA]['reachList'][indexB], 'reachLista', res.rows)
							this.$set(this.list[index]['goodsList'][indexA]['reachList'][indexB], 'allTotal', res.total)
						}
					})
				}
				this.$set(this.list[index]['goodsList'][indexA]['reachList'][indexB], 'arrFlag', !this.list[index]['goodsList'][indexA]['reachList'][indexB]['arrFlag'])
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
				this.$tab.navigateTo(
					'/pages/orderProcessingA/detail?childOrderId=' + item.childOrderId + '&orderType=1' + '&indextype=1000'
				);
			},
			checkboxChange() {
				this.$nextTick(() => {
					this.batchList = []
					let type = this.type
					this.list.forEach(item => {
						item.goodsList && item.goodsList.forEach(itema => {
							itema.reachList && itema.reachList.forEach(itemb => {
								itemb.reachLista && itemb.reachLista.forEach(itemc => {
									if (itemc.checkboxValue?.length) {
										this.batchList.push({
											merchantLineId: itemc.merchantLineId,
										})
									}
								})
							})
						})
					})
				})
			},
			tidyclose() {
				this.tidyshow = false
			},
			tidycloseA() {
				this.tidyshowA = false
				this.seleFlag = false
			},
			tidycloseB() {
				this.tidyshowB = false
				this.tidyUp.tidyUpRemarkvalue = ''
			},
			tidycloseC() {
				this.tidyshowC = false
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
				this.ddtype = ddtype
				this.qnum = ''
				this.tidyshowA = true
			},
			subClick() {
				let api = !this.arrivedFlag ? changeOptPosition : confirmArrivalGoods
				let query;
				if (!this.arrivedFlag) {
					query = {
						merchantLineId: this.merchantLineId,
						optPosition: this.tidyUp.tidyUpRemarkvalue
					}
				} else {
					let merchantLineIdList = []
					if (!this.itemdFlag) {
						this.batchList.forEach(item => {
							merchantLineIdList.push(item.merchantLineId)
						})
					}
					query = {
						merchantLineIdList: this.itemdFlag ? [this.merchantLineId] : merchantLineIdList,
						optPosition: this.tidyUp.tidyUpRemarkvalue
					}
				}
				api(query).then(res => {
					if (res.code == 200) {
						uni.showToast({
							title: !this.arrivedFlag ? '切换成功' : '确认到货成功',
							icon: "none"
						})
						this.tidyshowB = false
						this.tidyUp.tidyUpRemarkvalue = ''
						this.list = []
						this.batchList = []
						this.orderquery.pageNum = 1
						this.orderqueryA.pageNum = 1
						this.orderqueryB.pageNum = 1
						this.orderqueryC.pageNum = 1
						this.orderqueryD.pageNum = 1
						this.fncapShoppingChildOrderList()
					} else {
						uni.showToast({
							title: res.message,
							icon: "none"
						})
					}
				})
			},
			reset() {
				this.query.deliveryMerchantName = ''
				this.tidyshowA = false
				this.list = []
				this.orderquery.pageNum = 1
				this.orderqueryA.pageNum = 1
				this.orderqueryB.pageNum = 1
				this.orderqueryC.pageNum = 1
				this.orderqueryD.pageNum = 1
				this.fncapShoppingChildOrderList()
			},
			filterRoute() {
				this.tidyshowA = false
				this.list = []
				this.orderquery.pageNum = 1
				this.orderqueryA.pageNum = 1
				this.orderqueryB.pageNum = 1
				this.orderqueryC.pageNum = 1
				this.orderqueryD.pageNum = 1
				this.fncapShoppingChildOrderList()
			},
			handlePhone(Phone) {
				if (!Phone) {
					uni.showToast({
						title: '该商户暂无联系方式',
						icon: 'none'
					})
					return
				}
				this.makeCall(Phone)
			},
			makeCall(phoneNumber) {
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
			handlenavigation(lat, lng, name, address) {
				if (!lat || !lng) {
					uni.showToast({
						title: '该商户暂无地址导航',
						icon: 'none'
					})
					return
				}
				uni.openLocation({
					latitude: lat * 1,
					longitude: lng * 1,
					scale: 18,
					name,
					address,
					success: () => {
						console.log('地图导航已打开');
					},
					fail: (error) => {
						console.error('打开地图导航失败', error);
					}
				});
			},
			scrolltolower() {
				let debounce
				if (debounce) {
					clearTimeout(debounce);
				}
				debounce = setTimeout(() => {
					if (this.list.length < this.allTotal) {
						this.orderquery.pageNum++
						let query = {
							...this.orderquery,
							...this.query
						}
						orderTransferMerchantList(query).then(res => {
							if (res.code == 200) {
								this.list = this.list.concat(res.rows)
							}
						})
					} else {
						this.mFlag = true
					}
				}, 200);
			},
			scrolltolowerreachListaa(index, indexA, indexB) {
				let debounce;
				if (debounce) {
					clearTimeout(debounce);
				}
				debounce = setTimeout(() => {
					if (this.list[index]['goodsList'][indexA]['reachList'][indexB]['reachLista'].length < this.list[index]['goodsList'][indexA]['reachList'][indexB].allTotal) {
						this.orderqueryC.pageNum++
						let query = {
							...this.orderqueryC,
							...this.query
						}
						orderTransferThreeList(query).then(res => {
							if (res.code == 200) {
								this.$set(this.list[index]['goodsList'][indexA]['reachList'][indexB], 'reachLista', this.list[index]['goodsList'][indexA]['reachList'][indexB].reachLista.concat(res.rows));
							}
						})
					} else {
						this.$set(this.list[index]['goodsList'][indexA]['reachList'][indexB], 'mFlag', true)
					}
				}, 200);
			},
			positionChange(itemd, flag) {
				this.arrivedFlag = flag
				if (itemd) {
					this.tidyUp.tidyUpRemarkvalue = itemd.nextOptPosition
					this.merchantLineId = itemd.merchantLineId
					this.itemdFlag = true
				} else {
					this.itemdFlag = false
				}
				this.tidyshowB = true
			},
			findsu(data) {
				this.query = {
					...this.query,
					...data
				}
				this.fncapShoppingChildOrderList()
			},
			fncgetMerchantLineDetail(item) {
				this.rmerchantLineId = item.merchantLineId
				getMerchantLineDetail({
					childOrderId: item.childOrderId,
				}).then(res => {
					this.tidyshowC = true
					res.data.forEach(item => {
						item.line = []
						item.lineList.forEach(itema => {
							item.line.push({
								val: itema
							})
						})
						if (item.line.length > 5 && item.statusMessage) {
							item.line.splice(5, 0, {
								val: item.statusMessage,
								status: 1
							});
						}
					})
					this.resMsg = res.data
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.active-text{
		position: relative;
	}
	
	.underline-animation{
		position: absolute;
		bottom:-5px;
		left: 0;
		width: 100%;
		height: 2px;
		background-color: #e52309;
		animation:underlineAppear 0.3s ease-in-out;
	}
	
	@keyframes underlineApper {
		from{
			width:0;
		}
		to{
			width: 100%;
		}
	}
	
	.active-text{
		position: relative;
	}
	
	.underline-animation{
		position: absolute;
		bottom: -5px;
		left: 0;
		width: 100%;
		height: 2px;
		background-color: #e52309;
		animation: underlineAppear 0.3s ease-in-out;
	}
	
	@keyframes underlineApper{
		from{
			width: 0;
		}
		to{
			width: 100%;
		}
	}
	.container {
		display: flex;
		flex-direction: column;
		height: 93vh;
	}

	.listscroll {
		margin-top: 20rpx;
		flex: 1;
		overflow: auto;
	}

	::v-deep .u-popup {
		flex: 0;
	}

	.reachListaascroll {
		max-height: 80vh;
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
			font-size: 24rpx;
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
			display: flex;
			align-items: center;
			justify-content: center;
			background-image: linear-gradient(to bottom, #ffffff, #fff8f0);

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
		background-color: #ff8428;
		box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.2);
		padding: 10px 10px;
		color: #fff;
		font-weight: 600;
		font-size: 30rpx;

		.itedisbox {
			display: flex;
			align-items: center;
			width: 100%;
		}

		.itediselse {
			width: 100%;
		}

		.itedis {
			display: flex;
			justify-content: space-between;
			align-items: center;
			font-size: 32rpx !important;
			font-weight: bold;
			padding: 0 20rpx;
			font-family: STSong;

			.specsMerchantName {
				width: 80%;
				white-space: nowrap;
				overflow: hidden;
				text-overflow: ellipsis;
			}
		}

		.itedisa {
			margin-top: 30rpx;
			font-size: 30rpx;
			font-weight: 400;
			display: flex;
			justify-content: flex-end;
			padding: 0 20rpx;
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
				justify-content: flex-start;
				flex-wrap: wrap;
				gap: 10rpx;
				margin-top: 20rpx;

				.bu-l {
					color: white;
					font-size: 26rpx;
					font-weight: 500;
					padding: 15rpx 15rpx;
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

		.itedisbox {
			display: flex;
			align-items: center;
			width: 100%;
		}

		.itediselse {
			width: 100%;
			padding: 0 10rpx;
		}

		.itedis {
			display: flex;
			justify-content: space-between;
			align-items: center;
			font-size: 30rpx;
			padding: 10rpx 0;
			color: #fff;

			.specsMerchantName {
				width: 60%;
				white-space: nowrap;
				overflow: hidden;
				text-overflow: ellipsis;
			}

			.itedisicon {
				image {
					width: 50rpx;
					height: 50rpx;
					margin: 0 5rpx;
				}
			}
		}

		.itedis:nth-child(2) {
			margin-top: 10rpx;
			font-size: 26rpx;
			font-weight: 400;
		}
	}

	.list-arrived {
		background-color: #f7e9c6;
		width: 100%;
		min-height: 70rpx;
		height: auto;
		color: #000;
		font-weight: 600;
		font-size: 30rpx;
		padding: 20rpx 10rpx;

		.itedisbox {
			display: flex;
			align-items: center;
			width: 100%;
		}

		.reachboxinside {
			width: 100%;
			padding: 20rpx 25rpx;

			.itedis {
				display: flex;
				justify-content: space-between;
				align-items: center;
				padding: 5rpx 0;

				.itedisicon {
					image {
						width: 50rpx;
						height: 50rpx;
						margin: 0 5rpx;
					}
				}

				.specsMerchantName {
					width: 53%;
					white-space: nowrap;
					overflow: hidden;
					text-overflow: ellipsis;
				}
			}

			.itedis:nth-child(2) {
				font-size: 26rpx;
				font-weight: 400;
			}
		}
	}

	.reachbox {
		width: 100%;
		min-height: 40rpx;
		height: auto;
		background-color: #fff;
		color: #696969;
		font-weight: 600;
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

	.tidyboxC {
		padding: 20rpx 30rpx;
		box-sizing: border-box;
		width: 80vw;
		min-height: 40rpx;
		height: auto;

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
			margin-top: 20rpx;
		}

		.resMsgscroll {
			max-height: 85vh;
			height: auto;
			overflow-y: auto;
			padding: 0 5rpx;

			.resMsgbox {
				padding: 20rpx 30rpx;
				box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.7);
				border-radius: 20rpx;
				margin-bottom: 20rpx;
				color: #666;
				font-size: 30rpx;

				.valbox {
					display: flex;
					justify-content: space-between;
					align-items: center;

					span {
						color: red;
					}

					.valImg {
						width: 60rpx;
						height: 60rpx;

						image {
							width: 100%;
							height: 100%;
						}
					}
				}

				.dottedline {
					border-top: 1px dashed #000;
					width: 100%;
					height: 0;
				}
			}
		}
	}

	::v-deep .u-form-item__body__left {
		width: auto !important;
	}
</style>