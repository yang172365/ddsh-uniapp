<template>
	<view class="container">
		<view class="top-bu" v-if="type!=100">
			<!-- 			<view class="topscan" @click="scanCode">
				<image src="/static/images/scanImg.png" mode=""></image>
				<text style="margin-left: 10rpx;">扫码取货</text>
			</view> -->
			<u-button class="normal-btn" type="warning" text="路线筛选" style="width: 30%;margin-top: 30rpx;"
				@click="fulterClick(1)" color='#ff7f00'></u-button>
			<orderfilteringbut @findsu="findsu" style="width: 30%;margin-top: 30rpx;" />
			<view style="display: flex;">
				<h3 style="margin-right: 20rpx;">点内配送</h3>
				<u-switch v-model="isPointDelivery" asyncChange activeColor="#e52309" size="22"
					@change="isPointDeliveryChange"></u-switch>
			</view>
			<view style="display: flex;margin-top: 30rpx;" v-if="type==2">
				<h3 style="margin-right: 20rpx;">全部</h3>
				<u-switch v-model="isSelf" asyncChange activeColor="#e52309" size="22"
					@change="isSelfChange"></u-switch>
				<h3 style="margin-left: 20rpx;">个人</h3>
			</view>
		</view>
		<scroll-view class="listscroll" scroll-y="true" :show-scrollbar="false" scroll-with-animation
			@scrolltolower="scrolltolower">
			<view style="padding: 20rpx 40rpx;">
				<view class="" v-for="(item,index) in list" :key="index" style="margin-bottom:15rpx ;">
					<view style="display: flex;">

						<view class="itedisshu">
							{{type!=100?(type!=4? '取货点':'到货点'):(stype==1? '取货点':'到货点')}}
						</view>
						<view class="list-item">
							<view class="itedisbox" @click=" arrClick(index,item)">
								<!-- <view class="itedisshu">
								{{type!=100?(type!=4? '取货点':'到货点'):(stype==1? '取货点':'到货点')}}
							</view> -->
								<view class="itediselse">
									<view class="itedis">
										<view class="specsMerchantName">
											{{ type!=100? (type!=4? item.startNodeName:item.endNodeName):(stype==1? item.startNodeName:item.endNodeName)}}
										</view>
										<view class="" style="color: #000;" v-if="item.orderCount">
											共{{item.orderCount}}单
										</view>
									</view>
									<view class="itedisa">
										<span style="width: 90%;">{{item.nodeAddress}}</span>
										<view>
											{{!item.arrFlag?'展开':'收起'}}
										</view>
									</view>
								</view>
							</view>
						</view>
					</view>
					<view class="" style="padding: 0 10rpx;background-color:#F59A23;"
						v-for="(itema,indexa) in item.goodsList" v-if="item.arrFlag  " :key="indexa">
						<view class="list-itema" @click=" arrClickA(index,indexa,itema)">
							<view class="itedisbox">
								<view class="itedisshu">
									{{type!=100?(type!=4? '取货商户':'到货商户'):(stype==1? '取货商户':'到货商户')}}
								</view>
								<view class="itediselse">
									<view class="itedis">
										<view class="specsMerchantName">
											{{type!=100? (type!=4? itema.merchantName:itema.endMerchantName):(stype==1? itema.merchantName:itema.endMerchantName)}}
										</view>
										<view class="" style="color: #000;" v-if="itema.orderCount">
											共{{itema.orderCount}}单
										</view>
									</view>
									<view class="itedis">
										<view class="specsMerchantName">
											{{type!=100? (type!=4? itema.merchantAddress:itema.endMerchantAddress):(stype==1? itema.merchantAddress:itema.endMerchantAddress)}}
										</view>
										<view class="itedisicon"
											@click.stop="handlenavigation(type!=100? (type!=4? itema.merchantLat:itema.endMerchantLat):(stype==1? itema.merchantLat:itema.endMerchantLat),type!=100? (type!=4? itema.merchantLng:itema.endMerchantLng):(stype==1? itema.merchantLng:itema.endMerchantLng),type!=100? (type!=4? itema.merchantName:itema.endMerchantName):(stype==1? itema.merchantName:itema.endMerchantName),type!=100? (type!=4? itema.merchantAddress:itema.endMerchantAddress):(stype==1? itema.merchantAddress:itema.endMerchantAddress))">
											<image src="/static/images/naviga.png" mode=""></image>
										</view>
										<view class="itedisicon"
											@click.stop="handlePhone(type!=100? (type!=4? itema.merchantPhone:itema.endMerchantPhone):(stype==1? itema.merchantPhone:itema.endMerchantPhone))">
											<image src="/static/images/contact.png" mode=""></image>
										</view>
										<view>
											{{!itema.arrFlag?'展开':'收起'}}
										</view>
									</view>
								</view>
							</view>
						</view>
						<view class="" style="padding: 0 10rpx;background-color:#FFB75E;"
							v-for="(itemb,indexb) in itema.reachList" v-if="itema.arrFlag" :key="indexb">
							<view class="reachbox">
								<view class="itedisbox">
									<view class="itedisshu">
										{{type!=100?(type!=4? '到货点':'取货点'):(stype==1? '到货点':'取货点')}}
									</view>
									<view class="reachboxinside" @click.stop=" arrClickB(index,indexa,indexb,itemb)">
										<view class="itedis">
											<view class="" style="color: #000;font-size: 30rpx;margin-bottom: 10rpx;">
												{{type!=100? (type!=4? itemb.endNodeName:itemb.startNodeName):(stype==1? itemb.endNodeName:itemb.startNodeName)}}
											</view>
											<view class="" style="color: #000;font-size: 30rpx;"
												v-if="itemb.orderCount">
												共{{itemb.orderCount}}单
											</view>
										</view>
										<view class="" style="font-weight: 400;font-size: 26rpx;">
											{{type!=100? (type!=4? itemb.endNodeAddress:itemb.nodeAddress):(stype==1? itemb.endNodeAddress:itemb.nodeAddress)}}
										</view>
										<view
											style="display: flex;justify-content: space-between;margin: 10rpx 0;font-weight: 400;font-size: 26rpx">
											<view class="">
												时长:{{itemb.useTimeMinutes}}分钟
											</view>
											<view>
												{{!itemb.arrFlag?'展开':'收起'}}
												<!-- 					<u-icon :name="!itemb.arrFlag?'arrow-down':'arrow-up'" size="20"
													color="#000"></u-icon> -->
											</view>
										</view>
									</view>
								</view>
							</view>
							<view class="" style="padding: 0 10rpx;background-color:#FFD47A;">
								<view class="list-arrived" v-for="(itemc,indexc) in itemb.reachLista"
									v-if="itemb.arrFlag" :key="indexc"
									@click.stop=" listbClick(index,indexa,indexb,indexc,itemc)">
									<view class="itedisbox">
										<view class="itedisshu">
											{{type!=100?(type!=4? '到货商户':'取货商户'):(stype==1? '到货商户':'取货商户')}}
										</view>
										<view class="reachboxinside">
											<view class="itedis">
												<view class="specsMerchantName" style="width: 70%;">
													{{type!=100? (type!=4? itemc.endMerchantName:itemc.merchantName):(stype==1? itemc.endMerchantName:itemc.merchantName)}}
												</view>
												<view class="" style="color: #000;" v-if="itemc.orderCount">
													共{{itemc.orderCount}}单
												</view>
											</view>
											<view class="itedis">
												<view class="specsMerchantName" style="width: 60%;">
													{{type!=100? (type!=4? itemc.endMerchantAddress:itemc.merchantAddress):(stype==1? itemc.endMerchantAddress:itemc.merchantAddress)}}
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
													<!-- 	<u-icon :name="!itemc.arrFlag?'arrow-down':'arrow-up'" size="20"
														color="#000"></u-icon> -->
												</view>
												<!-- 	<view class="contact"
													@click.stop="handlePhone(type!=100? (type!=4? itemc.endMerchantPhone:itemc.merchantPhone):(stype==1? itemc.endMerchantPhone:itemc.merchantPhone))">
													联系商家
												</view>
												<view class="contact"
													@click.stop="handlenavigation(type!=100? (type!=4? itemc.endMerchantLat:itemc.merchantLat):(stype==1? itemc.endMerchantLat:itemc.merchantLat),type!=100? (type!=4? itemc.endMerchantLng:itemc.merchantLng):(stype==1? itemc.endMerchantLng:itemc.merchantLng),type!=100? (type!=4? itemc.endMerchantName:itemc.merchantName):(stype==1? itemc.endMerchantName:itemc.merchantName),type!=100? (type!=4? itemc.endMerchantAddress:itemc.merchantAddress):(stype==1? itemc.endMerchantAddress:itemc.merchantAddress))">
													导航
												</view> -->
											</view>
										</view>
									</view>
									<scroll-view class="reachListaascroll" v-if="itemc.arrFlag" scroll-y="true"
										:show-scrollbar="false" scroll-with-animation
										@scrolltolower="scrolltolowerreachListaa(index,indexa,indexb,indexc)">
										<view class="lista-arrived" v-for="(itemd,indexd) in itemc.reachListaa"
											:key="indexd" @click.stop="todetail(itemd)">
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
															取货位置
														</view>
														<view class="">
															{{itemd.pickUpOptPosition}}
														</view>
													</view>
													<view class="info-t">
														<view class="">
															到货位置
														</view>
														<view class="">
															{{itemd.arriveOptPosition}}
														</view>
													</view>
													<view class="info-t" v-if="itemd.deliveryTime ">
														<view class="">
															发货时间
														</view>
														<view class="">
															{{itemd.deliveryTime }}
														</view>
													</view>
													<view class="info-t" v-if="itemd.pickUpTime">
														<view class="">
															取货时间
														</view>
														<view class="">
															{{itemd.pickUpTime}}
														</view>
													</view>
													<view class="info-t" v-if="itemd.realPickUpTime">
														<view class="">
															实际取货时间
														</view>
														<view class="">
															{{itemd.realPickUpTime}}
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
													<view class="info-t" v-if="itemd.arriveTime">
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
												<view class="bu-list" v-if=" checkPermi(['ddpsdhcz','ddpsqhcz']) ">
													<!-- <view class="bu-list"> -->
													<u-checkbox-group v-model="itemd.checkboxValue" placement="column"
														v-if="type!=2" @change="checkboxChange">
														<u-checkbox activeColor="#e52309"
															:disabled="(type==4 || stype==2)&& itemd.pickupStatus!=2"
															:customStyle="{marginBottom: '8px'}">
														</u-checkbox>
													</u-checkbox-group>
													<view style="display: flex;align-items: center;">
														<view class="bu-l"
															@click.stop="fncgetMerchantLineDetail(itemd)">
															查看配送信息
														</view>
														<view class="bu-l"
															@click.stop="type==4 || stype==2? itemd.pickupStatus==2 ?pickupClick(itemd):'':pickupClick(itemd)"
															:style="{backgroundColor:(type==4 || stype==2) && itemd.pickupStatus!=2?'#ccc':''}"
															style="margin-left: 10rpx;"
															v-if="checkPermi([type==4?'ddpsdhcz':type==3?'ddpsqhcz':itemd.pickupStatus==1 ?'ddpsqhcz':'ddpsdhcz']) && type!=2">
															{{type==4 || stype==2?'到 货':type==3 ||type==1 ||  stype==1?'取 货':itemd.pickupStatus==1 ?'取 货':'到 货'}}
														</view>
														<!-- 					<view class="bu-l" style="margin-left: 20rpx;"
															v-if="checkPermi(['ddpszfcz'])"
															@click.stop="canceClick(itemd,false)">
															作 废
														</view> -->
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
				</view>
				<view class="moret" v-if="mFlag">
					暂无更多
				</view>
			</view>

		</scroll-view>
		<view class="listButton" v-if="checkPermi(['ddpsqhcz']) && batchList.length">
			<view class="bu-l" @click="pickupClick(null,true)">
				{{type==4?'批量到货':'批量取货'}}
			</view>
			<!-- 		<view class="bu-l" @click="canceClick(null,true)">
				批量作废
			</view> -->
		</view>
		<u-popup :show="tidyshow" @close="tidyclose" @open="tidyopen" mode="center" :round="20">
			<view class="tidybox">
				<view class="list-itemb-bu" v-for="(item,index) in tidyList" :key="index" @click="todetail(item)">
					<view class="itemb-title">
						<view class="titlew" style="width: 100%;">
							订单号:{{item.childOrderCode}}
						</view>
						<view class="titlew" style="width: 100%;">
							口袋号:{{item.childPocketNumber}}
						</view>
						<view class="titlew" style="width: 100%;">
							位置:{{item.optPosition}}
						</view>
						<view class="titlew">
							待取货:{{item.pickupStatus==1?'待取货':item.pickupStatus==2?'待到货':'配送完成'}}
						</view>
						<view class="titlew" style="width: 100%;">
							发货时间:{{item.deliveryTime}}
						</view>
						<view class="titlew" style="width: 100%;">
							到货时间:{{item.realArriveTime}}
						</view>
					</view>
					<view
						style="display: flex;align-items: center;justify-content: space-between;padding: 30rpx 40rpx;">
						<!-- 		<view class="">
							<u-checkbox-group placement="column" @change="checkboxChange">
								<u-checkbox :customStyle="{marginBottom: '8px'}">
								</u-checkbox>
							</u-checkbox-group>
						</view> -->
						<view class="bu-list">
							<view class="bu-l" @click.stop="pickupClick(item)">
								{{type==4?'到 货':'取 货'}}
							</view>
							<!-- 			<view class="bu-l">
								作 废
							</view> -->
						</view>
					</view>
				</view>

			</view>
		</u-popup>
		<u-popup :show="tidyshowA" @close="tidycloseA" @open="tidyopenA" mode="center" :round="20">
			<view class="tidyboxA">
				<view class="" style="display: flex;">
					<u-button type="primary" text="路线筛选" style="width: 30%;margin-top: 30rpx;"
						@click="filterRoute"></u-button>
					<u-button type="primary" text="重 置" style="width: 30%;margin-top: 30rpx;" @click="reset"></u-button>
					<u-button type="primary" text="全 选" style="width: 30%;margin-top: 30rpx;"></u-button>
				</view>
				<view class="routeList">
					<view class="">
						路线名称:
					</view>
					<view style="display: flex;align-items: baseline;justify-content: space-between;">
						<view class="">
							订单数量:
						</view>
						<u-checkbox-group placement="column" @change="checkboxChange">
							<u-checkbox :customStyle="{marginBottom: '8px'}">
							</u-checkbox>
						</u-checkbox-group>
					</view>
					<view class="">
						<view class="">
							开始节点名称::
						</view>
						<view class="">
							节点地址:
						</view>
					</view>
					<view class="">
						<view class="">
							到达节点名称::
						</view>
						<view class="">
							节点地址:
						</view>
					</view>
				</view>
			</view>
		</u-popup>
		<u-popup :show="tidyshowC" @close="tidycloseC" @open="tidyopenC" mode="center" :round="20">
			<view class="tidyboxA">
				<h3>路线筛选</h3>
				<u--form labelPosition="left" :model="query" ref="uForm">
					<view class="">
						<u-form-item label="名称:" borderBottom>
							<u--input v-model="orderqueryE.keyword" disabledColor="#ffffff" placeholder="请输入路线名称或节点名称"
								border="none"></u--input>
						</u-form-item>
					</view>
				</u--form>
				<view class="" style="display: flex;margin-bottom: 20rpx;">
					<u-button type="primary" text="搜 索" style="width: 30%;margin-top: 30rpx;"
						@click="filterRoute"></u-button>
					<u-button type="primary" text="重 置" style="width: 30%;margin-top: 30rpx;" @click="reset"></u-button>
				</view>
				<view class="moret" v-if="!selectList.length && seleFlag">
					暂无路线
				</view>
				<view class="" v-else>
					<scroll-view class="scrlistselectList" scroll-y="true" :show-scrollbar="false" scroll-with-animation
						@scrolltolower="scrolltolowerselectList">
						<view class="" style="padding: 20rpx 15rpx;">
							<view class="" v-for="(item, index) in selectList" :key="index">
								<view class="selectbox">
									<view class="vtitle">
										路线名称:{{ item.lineName }}
									</view>
									<view class="vtitle">
										开始节点:{{ item.startNodeName }}
									</view>
									<view class="vtitle">
										到达节点:{{ item.endNodeName }}
									</view>
									<view class="vtitle">
										节点地址:{{ item.nodeAddress }}
									</view>
									<view style="display: flex;justify-content: space-between;align-items: center;">
										<view class="">
											订单数量:{{ item.orderCount }}
										</view>
										<view class="">
											<u-checkbox-group v-model="item.checkboxValue" placement="column"
												@change="selectListChange">
												<u-checkbox activeColor="#e52309" :customStyle="{marginBottom: '0rpx'}">
												</u-checkbox>
											</u-checkbox-group>
										</view>
									</view>
								</view>
							</view>
							<view class="moret" v-if="selectListmFlag">
								暂无更多
							</view>
						</view>
					</scroll-view>
				</view>
				<view class="" style="display: flex;" v-if="selectList.length">
					<u-button type="primary" text="确 定" style="width: 30%;margin-top: 30rpx;"
						@click="subClickA"></u-button>
					<u-button type="primary" text="取 消" style="width: 30%;margin-top: 30rpx;"
						@click="resetA"></u-button>
				</view>
			</view>
		</u-popup>
		<u-popup :show="tidyshowB" @close="tidycloseB" @open="tidyopenB" mode="center" :round="20">
			<view class="tidyboxB">
				<h4 style="margin-bottom: 10rpx;">{{ arrFlag?'到货：到货位置输入(可以为空)':'作废:作废原因(可以为空)'}}</h4>
				<u--textarea style="margin-bottom: 30rpx;" v-model="tidyUp.tidyUpRemarkvalue"
					:placeholder="arrFlag?'请输入放置位置':'请输入作废理由'"></u--textarea>
				<view class="subtitle" @click="subClick">
					提交
				</view>
			</view>
		</u-popup>
		<u-popup :show="tidyshowD" @close="tidycloseD" @open="tidyopenD" mode="center" :round="20">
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
		<u-picker :show="show" ref="uPicker" keyName="label" :defaultIndex="[0]" :loading="loading" :columns="columns"
			@confirm="confirm" @change="changeHandler" @cancel="show=false"></u-picker>
		<u-calendar :show="calendarshow" mode="range" @confirm="calendarconfirm" @close="calendarclose"></u-calendar>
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
		awaitingPickupList,
		awaitingPickupTwoList,
		awaitingPickupThreeList,
		awaitingPickupFourList,
		awaitingPickupFiveList,
		lineSelectList,
		arriveList,
		arriveTwoList,
		arriveThreeList,
		arriveFourList,
		arriveFiveList,
		pickUpGoods,
		arriveGoods,
		deliveryGoodsCance,
		getMerchantLineDetail
	} from "@/api/system/userOrder"
	import {
		getDicts,
	} from "@/api/system/bus"
	import {
		login
	} from "../../api/login";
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
				isSelf: false,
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
				arrFlag: false,
				apFlag: false,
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
					title = '配送订单信息查看';
					break;
				case '2':
					title = '历史配送订单信息查看';
					break;
				case '3':
					title = '取货';
					break;
				case '4':
					title = '到货';
					break;
				case '100':
					title = '配送信息';
					break;
				default:
					title = '默认标题';
					break;
			}
			if (op.latitude && op.longitude) {
				this.orderquery.lat = op.latitude
				this.orderquery.lng = op.longitude
				this.orderqueryA.lat = op.latitude
				this.orderqueryA.lng = op.longitude
				this.orderqueryB.lat = op.latitude
				this.orderqueryB.lng = op.longitude
				this.orderqueryC.lat = op.latitude
				this.orderqueryC.lng = op.longitude
				this.orderqueryD.lat = op.latitude
				this.orderqueryD.lng = op.longitude
				this.orderqueryE.lat = op.latitude
				this.orderqueryE.lng = op.longitude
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
			} else if (type == 4) {
				this.orderquery.orderType = 2
				this.orderqueryA.orderType = 2
				this.orderqueryB.orderType = 2
				this.orderqueryC.orderType = 2
			} else if (type == 2) {
				this.orderquery.orderType = 3
				this.orderqueryA.orderType = 3
				this.orderqueryB.orderType = 3
				this.orderqueryC.orderType = 3
				this.orderqueryD.orderType = 3
			}
			uni.setNavigationBarTitle({
				title
			});
			if (this.type == 100) {
				this.childOrderId = op.childOrderId
				this.stype = op.stype
				this.fncarriveFiveList()
			} else {
				this.fncapShoppingChildOrderList()
			}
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
				let api = this.type == 4 ? arriveList : awaitingPickupList
				let apiquery = {
					...this.query,
					...this.orderquery
				};
				api(apiquery).then(res => {
					if (res.code == 200) {
						this.list = res.rows
						this.allTotal = res.total
					}
				})
			},
			fncarriveFiveList() {
				this.childquery.childOrderId = this.childOrderId
				this.childquery.pageNum = 1
				let api = this.stype == 2 ? arriveFiveList : awaitingPickupFiveList
				api(this.childquery).then(res => {
					if (res.code == 200) {
						let list = []
						this.allTotal = res.total
						res.rows.forEach(item => {
							list.push({
								arrFlag: true,
								lat: item.lat,
								lng: item.lng,
								startNodeName: item.startNodeName,
								endNodeName: item.endNodeName,
								nodeAddress: item.nodeAddress,
								goodsList: [{
									arrFlag: true,
									merchantName: item.merchantName,
									merchantPhone: item.merchantPhone,
									merchantLat: item.merchantLat,
									merchantLng: item.merchantLng,
									merchantAddress: item.merchantAddress,
									endMerchantName: item
										.endMerchantName,
									endMerchantAddress: item
										.endMerchantAddress,
									endMerchantPhone: item
										.endMerchantPhone,
									endMerchantLat: item
										.endMerchantLat,
									endMerchantLng: item
										.endMerchantLng,
									reachList: [{
										arrFlag: true,
										endNodeName: item.endNodeName,
										startNodeName: item.startNodeName,
										endNodeAddress: item.endNodeAddress,
										startNodeAddress: item.startNodeAddress,
										useTimeMinutes: item.useTimeMinutes,
										reachLista: [{
											arrFlag: true,
											merchantName: item
												.merchantName,
											merchantPhone: item
												.merchantPhone,
											merchantLat: item.merchantLat,
											merchantLng: item.merchantLng,
											merchantAddress: item
												.merchantAddress,
											endMerchantName: item
												.endMerchantName,
											endMerchantAddress: item
												.endMerchantAddress,
											endMerchantPhone: item
												.endMerchantPhone,
											endMerchantLat: item
												.endMerchantLat,
											endMerchantLng: item
												.endMerchantLng,
											reachListaa: [item]
										}]
									}]
								}]
							})
						})
						this.list = list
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
				if (this.type != 100 && !this.list[index]['arrFlag']) {
					this.orderqueryA.pageNum = 1
					if (this.type == 4) {
						this.orderqueryA.endNodeId = item.endNodeId
					} else {
						this.orderqueryA.startNodeId = item.startNodeId
					}
					let apiquery = {
						...this.query,
						...this.orderqueryA
					};
					let api = this.type == 4 ? arriveTwoList : awaitingPickupTwoList
					api(apiquery).then(res => {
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
					if (this.type == 4) {
						this.orderqueryB.endNodeId = item.endNodeId
						this.orderqueryB.endMerchantId = item.endMerchantId
					} else {
						this.orderqueryB.startNodeId = item.startNodeId
						this.orderqueryB.startMerchantId = item.merchantId
					}
					let apiquery = {
						...this.query,
						...this.orderqueryB
					};
					let api = this.type == 4 ? arriveThreeList : awaitingPickupThreeList
					api(apiquery).then(res => {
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
					if (this.type == 4) {
						this.orderqueryC.endNodeId = item.endNodeId
						this.orderqueryC.endMerchantId = item.endMerchantId
						this.orderqueryC.startNodeId = item.startNodeId
					} else {
						this.orderqueryC.startNodeId = item.startNodeId
						this.orderqueryC.startMerchantId = item.merchantId
						this.orderqueryC.endNodeId = item.endNodeId
					}
					let apiquery = {
						...this.query,
						...this.orderqueryC
					};
					let api = this.type == 4 ? arriveFourList : awaitingPickupFourList
					api(apiquery).then(res => {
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
			listbClick(index, indexA, indexB, indexC, item) {
				if (this.type != 100 && !this.list[index]['goodsList'][indexA]['reachList'][indexB]['reachLista'][indexC][
						'arrFlag'
					]) {
					this.orderqueryD.pageNum = 1
					this.orderqueryD.startNodeId = item.startNodeId
					this.orderqueryD.startMerchantId = item.merchantId
					this.orderqueryD.endNodeId = item.endNodeId
					this.orderqueryD.endMerchantId = item.endMerchantId
					let apiquery = {
						...this.query,
						...this.orderqueryD
					};
					let api = this.type == 4 ? arriveFiveList : awaitingPickupFiveList
					api(apiquery).then(res => {
						console.log('res', res);
						if (res.code == 200) {
							if (res.rows?.length && this.batchList?.length) {
								this.batchList.forEach(itemB => {
									res.rows.forEach(item => {
										if (itemB.merchantLineId === item.merchantLineId) {
											item.checkboxValue = ['']
										}
									})
								});
							}
							this.$set(this.list[index]['goodsList'][indexA]['reachList'][indexB]['reachLista'][
									indexC
								], 'reachListaa', res
								.rows)
							this.$set(this.list[index]['goodsList'][indexA]['reachList'][indexB]['reachLista'][
									indexC
								], 'allTotal', res
								.total)
						}
					})
				}
				this.$set(this.list[index]['goodsList'][indexA]['reachList'][indexB]['reachLista'][indexC], 'arrFlag', !
					this.list[index][
						'goodsList'
					][
						indexA
					]['reachList'][indexB]['reachLista'][indexC][
						'arrFlag'
					])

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
			todetail(item) {
				let type;
				if (this.type == 100) {
					type = this.stype == 2 ? 4 : 3
				} else {
					type = this.type
				}
				this.$tab.navigateTo(
					'/pages/delivery/detail?merchantLineId=' + item.merchantLineId + '&type=' + type
				);
			},
			fulterClick(ddtype) {
				this.ddtype = ddtype
				this.qnum = ''
				this.tidyshowC = true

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
				console.log(this.query);
				this.show = false

			},
			changeHandler(e) {
				const {
					columnIndex,
					index,
					indexs,
					// 微信小程序无法将picker实例传出来，只能通过ref操作
					picker = this.$refs.uPicker
				} = e
				if (this.changeFlag) {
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
				this.show = true
				this.changeFlag = true
				uni.hideKeyboard();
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
				this.columns = []
				this.ntype = ntype
				this.show = true
				this.changeFlag = false
				uni.hideKeyboard();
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
				console.log(this.list);
				const specsIdList = []
				this.list.forEach(item => {
					item.goodsList.forEach(itema => {
						itema.detailList.forEach(itemb => {
							console.log('itemb', typeof itemb.checkboxValue);
							// console.log('itemb', itemb.checkboxValue.length);
							console.log('itemb', itemb.checkboxValue);
							if (itemb.checkboxValue?.length) {
								specsIdList.push(itemb.specsId)
							}
						})
					})
				})
				console.log('specsIdList', specsIdList);
				// this.tidyUp.childOrderId = item.childOrderId
				// this.tidyUp.specsId = item.specsId
				// this.tidyshowB = true
			},
			cancelClick(item) {
				console.log(item);
			},
			subClick() {
				let queryList = []
				if (this.arrFlag) {
					console.log(1);
					queryList = {
						merchantLineIdList: this.merchantLineIdList,
						optPosition: this.tidyUp.tidyUpRemarkvalue
					}
				} else {
					if (!this.apFlag) {
						console.log(2);
						queryList = [{
							childOrderId: this.tidyUp.childOrderId,
							optPosition: this.tidyUp.tidyUpRemarkvalue,
						}]
					} else {
						console.log(3);
						this.specsIdList.forEach(item => {
							item.optPosition = this.tidyUp.tidyUpRemarkvalue
						})
						queryList = this.specsIdList
					}
				}
				let api = this.arrFlag ? arriveGoods : deliveryGoodsCance
				console.log('api', api);
				console.log('queryList', queryList);
				api(queryList).then(res => {
					if (res.code == 200) {
						uni.showToast({
							title: '提交成功',
							icon: "none"
						})
						if (this.type == 100) {
							this.fncarriveFiveList()
						} else {
							this.batchList = []
							this.tidyshowB = false
							this.tidyUp.tidyUpRemarkvalue = ''
							this.list = []
							this.orderquery.pageNum = 1
							this.orderqueryA.pageNum = 1
							this.orderqueryB.pageNum = 1
							this.orderqueryC.pageNum = 1
							this.orderqueryD.pageNum = 1
							this.batchList = []
							this.fncapShoppingChildOrderList()
						}
					}
				})

			},
			reset() {
				this.selectList = []
				this.orderqueryE.keyword = ''
				this.seleFlag = false
			},
			resetA() {
				this.tidyshowC = false
				this.reset()
			},
			calendarconfirm(e) {
				this.calendarTitle = e[0] + '~' + e[e.length - 1]
				this.calendarshow = false
			},
			calendarclose() {
				this.calendarshow = false
			},
			filterRoute() {
				lineSelectList(this.orderqueryE).then(res => {
					console.log('res', res);
					if (res.code == 200) {
						this.seleFlag = true
						this.selectList = res.rows
					}
				})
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
				this.makeCall(Phone)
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
			isPointDeliveryChange(e) {
				let that = this
				uni.showModal({
					content: e ? '确认开启搜索点内配送' : '确认关闭搜索点内配送',
					icon: 'none',
					success(res) {
						if (res.confirm) {
							that.isPointDelivery = e
							that.orderquery.isPointDelivery = that.isPointDelivery ? 1 : ''
							that.orderqueryA.isPointDelivery = that.isPointDelivery ? 1 : ''
							that.orderqueryB.isPointDelivery = that.isPointDelivery ? 1 : ''
							that.orderqueryC.isPointDelivery = that.isPointDelivery ? 1 : ''
							that.orderqueryD.isPointDelivery = that.isPointDelivery ? 1 : ''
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
			scrolltolowerselectList() {
				console.log(54545);
			},
			selectListChange(e) {
				console.log(e);
				// this.list.forEach(item => {
				// 	item.goodsList.forEach(itema => {
				// 		itema.detailList.forEach(itemb => {
				// 			if (itemb.checkboxValue?.length) {
				// 				specsIdList.push({
				// 					childOrderId: itemb.childOrderId,
				// 					childOrderGoodsId: itemb.childOrderGoodsId,
				// 					specsId: itemb.specsId,
				// 					childOrderId: itemb.childOrderId,
				// 				})
				// 			}
				// 		})

				// 	})
				// })
			},
			subClickA() {
				this.selectList.forEach(item => {
					console.log('itemitem', item);
					if (item.checkboxValue?.length) {
						this.selectIdlist.push(item.lineId)
					}
				})
				if (!this.selectIdlist.length) {
					uni.showToast({
						title: '请选择节点',
						icon: 'none'
					})
					return
				}
				this.tidyshowC = false
				this.seleFlag = false
				this.list = []
				this.orderquery.lineIdList = this.selectIdlist
				this.orderqueryA.lineIdList = this.selectIdlist
				this.orderqueryB.lineIdList = this.selectIdlist
				this.orderqueryC.lineIdList = this.selectIdlist
				this.orderqueryD.lineIdList = this.selectIdlist
				this.orderquery.pageNum = 1
				this.orderqueryA.pageNum = 1
				this.orderqueryB.pageNum = 1
				this.orderqueryC.pageNum = 1
				this.orderqueryD.pageNum = 1
				this.fncapShoppingChildOrderList()
			},
			canceClick(item, flag = false) {
				if (flag) {
					console.log('this.batchList', this.batchList);
				}
				this.apFlag = flag
				this.tidyshowB = true
				this.arrFlag = false
				this.tidyUp.tidyUpRemarkvalue = ''
				if (!flag) this.tidyUp.childOrderId = item.childOrderId
			},
			pickupClick(item, flag = false) {
				let merchantLineIdList = []
				if (flag) {
					this.batchList.forEach(merchitem => {
						merchantLineIdList.push(merchitem.merchantLineId)
					})
				} else {
					merchantLineIdList.push(item.merchantLineId)
				}
				this.merchantLineIdList = merchantLineIdList
				if (this.type == 4 || (this.type == 100 && this.stype == 2)) {
					this.tidyshowB = true
					this.arrFlag = true
					this.tidyUp.tidyUpRemarkvalue = ''
					return
				}
				let that = this
				uni.showModal({
					content: this.type == 4 ? '确认到货' : '确认取货',
					icon: 'none',
					success(res) {
						if (res.confirm) {
							let sapi = this.type == 4 ? arriveGoods :
								pickUpGoods
							sapi({
								merchantLineIdList
							}).then(res => {
								if (res.code == 200) {
									uni.showToast({
										title: that.type == 4 ? '到货成功' : '取货成功',
										icon: "none",
										duration: 3000
									})
									if (that.type == 100) {
										that.fncarriveFiveList()
									} else {
										that.list = []
										that.batchList = []
										that.orderquery.pageNum = 1
										that.orderqueryA.pageNum = 1
										that.orderqueryB.pageNum = 1
										that.orderqueryC.pageNum = 1
										that.orderqueryD.pageNum = 1
										that.fncapShoppingChildOrderList()
									}
								}
							}).catch(rev => {
								uni.showToast({
									title: rev,
									icon: "none"
								})
							})
						}
					},
				})
			},
			scanCode() {
				let that = this
				uni.scanCode({
					scanType: ['qrCode'],
					onlyFromCamera: true, // 只允许从相机扫码
					success: (res) => {
						let resultmerchantLineId = JSON.parse(res.result).childOrderId
						const firstKey = Object.keys(JSON.parse(res.result))[0];
						if (firstKey == 'childOrderId') {
							pickUpGoods({
								childOrderId: resultmerchantLineId,
							}).then(res => {
								if (res.code == 200) {
									uni.showToast({
										title: that.type == 4 ? '到货成功' : '取货成功',
										icon: "none",
										duration: 3000
									})
									that.tidyshow = false
									that.list = []
									that.orderquery.pageNum = 1
									that.orderqueryA.pageNum = 1
									that.orderqueryB.pageNum = 1
									that.orderqueryC.pageNum = 1
									that.orderqueryD.pageNum = 1
									that.fncapShoppingChildOrderList()
								}
							}).catch(rev => {
								uni.showToast({
									title: rev,
									icon: "none"
								})
							})
							// 可以根据扫码结果进行后续操作，例如跳转页面
						} else {
							uni.showToast({
								title: '该订单不支持当前操作',
								icon: 'none'
							})
						}

					},
					fail: (err) => {
						uni.showToast({
							title: "取消扫码",
							icon: "none",
						});
					},
				});
			},
			checkboxChange() {
				this.$nextTick(() => {
					this.batchList = []
					let type = this.type
					this.list.forEach(item => {
						item.goodsList && item.goodsList.forEach(itema => {
							itema.reachList && itema.reachList.forEach(itemb => {
								itemb.reachLista && itemb.reachLista.forEach(itemc => {
									itemc.reachListaa && itemc.reachListaa
										.forEach(itemd => {
											if (itemd.checkboxValue
												?.length) {
												this.batchList.push({
													merchantLineId: itemd
														.merchantLineId,
												})
											}
										})
								})
							})
						})
					})
					console.log('this.batchList', this.batchList);
				})
			},
			scrolltolower() {
				console.log('456123', 789);
				let debounce;
				if (debounce) {
					clearTimeout(debounce);
				}
				debounce = setTimeout(() => {
					if (this.type != 100) {
						if (this.list.length < this.allTotal) {
							this.orderquery.pageNum++
							let api = this.type == 4 ? arriveList : awaitingPickupList
							let apiquery = {
								...this.query,
								...this.orderquery
							};
							api(apiquery).then(res => {
								if (res.code == 200) {
									this.list = this.list.concat(res.rows)
								}
							})
						} else {
							this.mFlag = true
						}
					} else {
						console.log('灌灌灌灌', this.list.length);
						console.log('灌灌灌灌', this.allTotal);
					}

				}, 200);
			},
			scrolltolowerreachListaa(index, indexA, indexB, indexC) {
				let debounce;
				if (debounce) {
					clearTimeout(debounce);
				}
				debounce = setTimeout(() => {
					if (this.type != 100) {
						if (this.list[index]['goodsList'][indexA]['reachList'][indexB]['reachLista'][indexC][
								'reachListaa'
							].length < this.list[index]['goodsList'][indexA]['reachList'][indexB]['reachLista'][
								indexC
							]
							.allTotal) {
							this.orderqueryD.pageNum++
							let api = this.type == 4 ? arriveFiveList : awaitingPickupFiveList
							let apiquery = {
								...this.query,
								...this.orderqueryD
							};
							api(apiquery).then(res => {
								if (res.code == 200) {
									// this.list = this.list.concat(res.rows)
									this.$set(this.list[index]['goodsList'][indexA]['reachList'][indexB][
											'reachLista'
										][indexC], 'reachListaa', this.list[index]['goodsList'][indexA]
										[
											'reachList'
										][indexB]['reachLista'][indexC].reachListaa.concat(res.rows));
								}
							})
						} else {
							// this.mFlag = true
							this.$set(this.list[index]['goodsList'][indexA][
								'reachList'
							][indexB]['reachLista'][indexC], 'mFlag', true)
						}
					}
				}, 200);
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
					console.log('res', res);
					this.tidyshowD = true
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
	.container {
		display: flex;
		flex-direction: column;
		height: 93vh;
	}

	.listscroll {
		margin-top: 20rpx;
		flex: 1;
		// height: calc(100vh - 350rpx);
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

		.topscan {
			display: flex;
			align-items: center;

			image {
				width: 50rpx;
				height: 50rpx;
			}
		}
	}
.itedisshu {
			writing-mode: vertical-rl;
			letter-spacing: 6rpx;
			background-color: #ff8428;
			color: #ffffff;
			width: 60rpx;
			height: 160rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			text-align: center;
			line-height: 1.5;
			font-size: 30rpx;
			font-weight: bold;
			border-radius: 12rpx;
			box-shadow: 0 6rpx 12rpx rgba(255, 132, 40, 0.15);
			// background-image: linear-gradient(to bottom, #ffffff, #fff8f0);

		}
	.list-item {
		width: 100%;
		min-height: 70rpx;
		// height: auto;
		background-color: #ffffff;
		// border-radius: 20rpx;
		box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.2);
		padding: 5px 5px;
		color: black;
		font-weight: 600;
		font-size: 30rpx;
		color: #ff8428;


		.itedisbox {
			display: flex;
			align-items: center;
			width: 100%;
		}

		.itedisshu {
			writing-mode: vertical-rl;
			letter-spacing: 8rpx;
			background-color: #ccc;
			width: 60rpx;
			height: 120rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			text-align: center;
			line-height: 1.5;

		}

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
			font-family: STSong;
			padding: 5px;

			.specsMerchantName {
				margin-left: -8px;
				// width: 70%;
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

		.itedisa {
			margin-top: 30rpx;
			font-size: 26rpx;
			font-weight: 400;
			display: flex;
			justify-content: space-between;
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
					background-color: #ff8428;
					border-radius: 20rpx;
					color: #fff;
				}
			}
		}

	}

	.list-itema {
		background-color:#ff8428;
		width: 100%;
		min-height: 70rpx;
		height: auto;
		font-weight: 600;
		font-size: 30rpx;
		padding: 20rpx 10rpx;
		color: #ffffff;
		// display: flex;

		.itedisbox {
			display: flex;
			align-items: center;
			width: 100%;
		}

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

			.itedisicon {
				image {
					width: 50rpx;
					height: 50rpx;
				}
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

		.itedis:nth-child(2) {
			margin-top: 40rpx;
			font-size: 26rpx;
			font-weight: 400;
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
		background-color: #ffffff;
		// background-color: #FFD47A;
		color: black;
		font-weight: 600;
		font-size: 30rpx;
		padding: 0rpx 10rpx;
		color: #ff8428;

		.itedisbox {
			display: flex;
			align-items: center;
			width: 100%;
		}

		.itedisshu {
			writing-mode: vertical-rl;
			letter-spacing: 8rpx;
			// background-color: #ff8428;
			width: 60rpx;
			height: 140rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			text-align: center;
			line-height: 1.5;
		}

		.reachboxinside {
			width: 100%;
			padding: 10rpx 15rpx;
			// border-top: 1px dashed #cbcbcb;

			.itedis {
				display: flex;
				justify-content: space-between;
				align-items: center;
				padding: 20rpx 0;

			}
		}


	}

	.list-arrived {
		background-color: #ff8428;
		// background-color: #f7e9c6;
		width: 100%;
		min-height: 70rpx;
		height: auto;
		color: #ffffff;
		font-weight: 600;
		font-size: 30rpx;
		padding: 20rpx 10rpx;

		.itedisbox {
			display: flex;
			align-items: center;
			width: 100%;
		}

		.itedisshu {
			writing-mode: vertical-rl;
			letter-spacing: 8rpx;
			background-color: #ffffff;
			width: 60rpx;
			height: 160rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			text-align: center;
			line-height: 1.5;
			color: #ff8428;
		}

		.reachboxinside {
			width: 100%;
			// background-color: #FFE196;
			padding: 20rpx 25rpx;
			// border-top: 1px dashed #cbcbcb;

			.itedis {
				display: flex;
				justify-content: space-between;
				align-items: center;
				padding: 5rpx 0;

				.itedisicon {
					image {
						width: 50rpx;
						height: 50rpx;
					}
				}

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

			.itedis:nth-child(2) {
				font-size: 26rpx;
				font-weight: 400;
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
				// border: 1rpx solid red;
				box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.7);
				border-radius: 20rpx;
				margin-bottom: 20rpx;
				color: #666;
				font-size: 30rpx;
				.valbox{
					display: flex;
					justify-content: space-between;
					align-items: center;
					span{
						color: red;
					}
					.valImg{
						width: 60rpx;
						height: 60rpx;
						image{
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