<template>
	<view class="">
		<view class="top-bu" v-if="type!=100">
			<u-button type="warning" text="配送商户筛选" style="width: 30%;margin-top: 30rpx;"
				@click="fulterClick(1)" color='#ff7f00'></u-button>
			<orderfilteringbut @findsu="findsu" style="width: 30%;margin-top: 30rpx;" />
		</view>
		<scroll-view class="listscroll"
			:style="{ height:type==100?'calc(100vh - 50rpx)': batchList.length ? 'calc(100vh - 350rpx)' : 'calc(100vh - 230rpx)' }"
			scroll-y="true" :show-scrollbar="false" scroll-with-animation @scrolltolower="scrolltolower">
			<view style="padding: 20rpx 40rpx;">
				<view class="" v-for="(item,index) in list" :key="index" style="margin-bottom:30rpx ;">
					<view class="list-item">
						<view class="" @click=" arrClick(index,item)">
							<view class="itedis">
								<view class="specsMerchantName" style="width: 50%;">{{item.orderMerchantName}}</view>
								<view class="" style="color: #9B9B9B;" v-if="item.orderCount">
									共{{item.orderCount}}单
								</view>
								<view class="contact" @click.stop="handlePhone(item.orderMerchantPhone)">
									联系商家
								</view>
								<view>
									<u-icon :name="!item.arrFlag?'arrow-down':'arrow-up'" size="20"
										color="#000"></u-icon>
								</view>
							</view>
							<view class="itedis">
								<view class="specsMerchantName">

									{{item.orderMerchantAddress}}
								</view>
								<view class="contact"
									@click.stop="handlenavigation(item.orderMerchantLat,item.orderMerchantLng,item.orderMerchantName,item.orderMerchantAddress)">
									导航
								</view>

							</view>
						</view>
					</view>
					<view class="" v-for="(itema,indexa) in item.goodsList" v-if="item.arrFlag  " :key="indexa">
						<view class="list-itema" @click=" arrClickA(index,indexa,itema)">
							<view class="itedis">
								<view class="specsMerchantName">
									{{itema.deliveryMerchantName}}
								</view>
								<view class="" style="color: #9B9B9B;" v-if="itema.orderCount">
									共{{itema.orderCount}}单
								</view>
								<view class="contact" @click.stop="handlePhone(itema.deliveryMerchantPhone)">
									联系商家
								</view>

							</view>
							<view class="itedis">
								<view class="specsMerchantName">
									{{itema.deliveryMerchantAddress}}
								</view>
								<view class="contact"
									@click.stop="handlenavigation(itema.deliveryMerchantLat,itema.deliveryMerchantLng,itema.deliveryMerchantName,itema.deliveryMerchantAddress)">
									导航
								</view>
								<view>
									<u-icon :name="!itema.arrFlag?'arrow-down':'arrow-up'" size="20"
										color="#000"></u-icon>
								</view>
							</view>
							<view class="dottedline" v-if="!itema.arrFlag"></view>
						</view>
						<view class="list-arrived" v-for="(itemc,indexc) in itema.reachList" v-if="itema.arrFlag"
							:key="indexc" @click.stop=" arrClickB(index,indexa,indexc,itemc)">
							<view class="reachboxinside">
								<view class="itedis">
									<view class="specsMerchantName" style="width: 70%;">
										{{itemc.deliveryMerchantName || itemc.pickUpMerchantName}}
									</view>
									<view class="" style="color: #9B9B9B;" v-if="itemc.orderCount">
										共{{itemc.orderCount}}单
									</view>
									<view>
										<u-icon :name="!itemc.arrFlag?'arrow-down':'arrow-up'" size="20"
											color="#000"></u-icon>
									</view>
								</view>
								<view class="itedis">
									<view class="specsMerchantName" style="width: 100%;">
										{{itemc.deliveryMerchantAddress || itemc.pickUpMerchantAddress}}
									</view>
								</view>
								<view class="itedis">
									<view class="contact" @click.stop="handlePhone(itemc.pickUpMerchantPhone)">
										联系商家
									</view>
									<view class="contact"
										@click.stop="handlenavigation(itemc.pickUpMerchantLat,itemc.pickUpMerchantLng,itemc.pickUpMerchantName,itemc.pickUpMerchantAddress)">
										导航
									</view>
									<!-- 	<view class="contact" @click.stop="pickupClick(itemc)">
										{{type==4?'到货':'取货'}}
									</view> -->
									<!-- 		<view class="contact" v-if="type!=4" @click.stop="scanCode(itemc)">
										扫一扫取货
									</view> -->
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
											<view class="info-t" style="color: #000;font-size: 32rpx;font-weight: 600;">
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
													{{itemd.optPosition}}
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
										<view class="bu-list"
											v-if="checkPermi(['bus:apShoppingChildOrder:changeOptPosition'])">
											<!-- <view class="bu-list"> -->
											<view class="bu-l" @click.stop="positionChange(itemd)">
												位置切换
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
				<view class="moret" v-if="mFlag">
					暂无更多
				</view>
			</view>
		</scroll-view>
		<u-popup :show="tidyshowC" @close="tidycloseC" @open="tidyopenC" mode="center" :round="20">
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
				<h4 style="margin-bottom: 10rpx;">位置切换：位置输入(可以为空)</h4>
				<u--textarea style="margin-bottom: 30rpx;" v-model="tidyUp.tidyUpRemarkvalue"
					placeholder="请输入放置位置"></u--textarea>
				<view class="subtitle" @click="subClick">
					提交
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
		changeOptPosition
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
				merchantLineId: ''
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
						// let data = res.rows[0]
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
										pickUpMerchantName: item
											.pickUpMerchantName,
										pickUpMerchantPhone: item
											.pickUpMerchantPhone,
										pickUpMerchantLat: item.pickUpMerchantLat,
										pickUpMerchantLng: item.pickUpMerchantLng,
										pickUpMerchantAddress: item
											.pickUpMerchantAddress,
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
							// this.$set(this.list[index]['goodsList'][indexA], 'detailList', res.rows)
							this.$set(this.list[index]['goodsList'][indexA], 'reachList', res.rows)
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
							this.$set(this.list[index]['goodsList'][indexA]['reachList'][indexB], 'reachLista', res
								.rows)
							this.$set(this.list[index]['goodsList'][indexA]['reachList'][indexB], 'allTotal', res
								.total)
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
			todetail(item) {
				this.$tab.navigateTo(
					'/pages/orderProcessingA/detail?childOrderId=' + item.childOrderId + '&orderType=1'
				);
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
				this.ddtype = ddtype
				this.qnum = ''
				this.tidyshowC = true
			},
			subClick() {
				changeOptPosition({
					merchantLineId: this.merchantLineId,
					optPosition: this.tidyUp.tidyUpRemarkvalue
				}).then(res => {
					if (res.code == 200) {
						uni.showToast({
							title: '切换成功',
							icon: "none"
						})
						this.tidyshowB = false
						this.tidyUp.tidyUpRemarkvalue = ''
						this.list = []
						this.orderquery.pageNum = 1
						this.orderqueryA.pageNum = 1
						this.orderqueryB.pageNum = 1
						this.orderqueryC.pageNum = 1
						this.orderqueryD.pageNum = 1
						this.fncapShoppingChildOrderList()
					}
				})
			},
			reset() {
				this.query.deliveryMerchantName = ''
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
			handlePhone(Phone) {
				if (!Phone) {
					uni.showToast({
						title: '该商户暂无联系方式',
						icon: 'none'
					})
					return
				}
				uni.makePhoneCall({
					phoneNumber: Phone,
					success(res) {
						console.log(res, 's')
					},
				})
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
						let api = this.type == 4 ? arriveList : awaitingPickupList
						api(query).then(res => {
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
					if (this.list[index]['goodsList'][indexA]['reachList'][indexB][
							'reachLista'
						].length < this.list[index]['goodsList'][indexA]['reachList'][indexB]
						.allTotal) {
						this.orderqueryC.pageNum++
						let query = {
							...this.orderqueryC,
							...this.query
						}
						orderTransferThreeList(query).then(res => {
							if (res.code == 200) {
								// this.list = this.list.concat(res.rows)
								this.$set(this.list[index]['goodsList'][indexA]['reachList'][indexB],
									'reachLista', this.list[index]['goodsList'][indexA][
										'reachList'
									][indexB].reachLista.concat(res.rows));
							}
						})
					} else {
						// this.mFlag = true
						this.$set(this.list[index]['goodsList'][indexA][
							'reachList'
						][indexB], 'mFlag', true)
					}
				}, 200);
			},
			positionChange(itemd) {
				this.tidyUp.tidyUpRemarkvalue = itemd.optPosition
				this.merchantLineId = itemd.merchantLineId
				this.tidyshowB = true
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
	.listscroll {
		margin-top: 20rpx;
		height: calc(100vh - 350rpx);
		overflow: auto;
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
		background-color: #F5F5F5;
		// border-radius: 20rpx;
		box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.2);
		padding: 20rpx 25rpx;
		color: black;
		font-weight: 600;
		font-size: 30rpx;

		.itedis {
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding-top: 25rpx;

			.specsMerchantName {
				width: 70%;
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

	.lista-arrived {
		background-color: #fff;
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
			background-color: #F5F5F5;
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
					background-color: #e52309;
					border-radius: 20rpx;
				}
			}
		}

	}

	.list-itema {
		background-color: #fff;
		width: 100%;
		min-height: 70rpx;
		height: auto;
		font-weight: 600;
		font-size: 28rpx;
		padding: 20rpx 34rpx;

		.itedis {
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 20rpx 0;

			.specsMerchantName {
				width: 60%;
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

		.dottedline {
			border-top: 1px solid #ccc;
			width: 100%;
			height: 0;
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
				background-color: #e52309;
				border-radius: 20rpx;
				margin-right: 20rpx;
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

	::v-deep .u-form-item__body__left {
		width: auto !important;
	}
</style>