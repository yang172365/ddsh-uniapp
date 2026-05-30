import request from '@/utils/request'
import upload from '@/utils/upload'
// 订单处理-商户列表
export function commodityMerchantList(params) {
	return request({
		url: '/bus/commodityMerchant/list',
		method: 'get',
		params
	})
}
// 订单处理-订单[子]列表
export function getchildOrderList(params) {
	return request({
		url: '/bus/orderDeal/v1/childOrderList',
		method: 'get',
		params
	})
}
// 根据商户id查询数量
export function getChildOrderCount(merchantId) {
	return request({
		url: '/bus/orderDeal/v1/getChildOrderCount/' + merchantId,
		method: 'get',
	})
}
// 查询订单状态的数量
export function getChildOrderDetailCount(data) {
	return request({
		url: '/bus/orderDeal/v1/getChildOrderDetailCount',
		method: 'post',
		data
	})
}
// 打印子小票-测试
export function printChildOrderr(params) {
	return request({
		url: '/bus/print/printChildOrderr',
		method: 'get',
		params
	})
}
// 理货-单个
export function updateOneTidyUpStatus(data) {
	return request({
		url: '/bus/orderDeal/v1/updateOneTidyUpStatus',
		method: 'post',
		data
	})
}
// 理单
export function updateChildOrderTidyUpStatus(data) {
	return request({
		url: '/bus/orderDeal/v1/updateChildOrderTidyUpStatus',
		method: 'post',
		data
	})
}
// 发货
export function updateChildOrderShipment(data) {
	return request({
		url: '/bus/orderDeal/v1/updateChildOrderShipment',
		method: 'post',
		data
	})
}
// 理货商品列表
export function getChildOrderGoodsList(params) {
	return request({
		url: '/bus/orderDeal/v1/getChildOrderGoodsList',
		method: 'get',
		params
	})
}
// 理单-订单列表
export function getTidyUpOrderList(params) {
	return request({
		url: '/bus/orderDeal/v1/getTidyUpOrderList',
		method: 'get',
		params
	})
}

// 用户头像上传
export function uploadImgA(data) {
	return upload({
		url: '/common/upload',
		name: data.name,
		filePath: data.filePath
	})
}
// 获取街道
export function allAreaList() {
	return request({
		url: '/system/area/allAreaList',
		method: 'get',

	})
}
// 获取街道
export function getAllStreets(data) {
	return request({
		url: '/system/area/getAllStreets/' + data,
		method: 'get',

	})
}
// 一级分类商品
export function levelOneTreeData() {
	return request({
		url: '/bus/commodityCategory/levelOneTreeData',
		method: 'get',

	})
}
// 二级分类商品
export function levelTwoTreeData(data) {
	return request({
		url: '/bus/commodityCategory/levelTwoTreeData/' + data,
		method: 'get',

	})
}
// 一级分类半成品
export function flevelOneTreeData() {
	return request({
		url: '/bus/foodCategory/levelOneTreeData',
		method: 'get',

	})
}
// 二级分类半成品
export function flevelTwoTreeData(data) {
	return request({
		url: '/bus/foodCategory/levelTwoTreeData/' + data,
		method: 'get',

	})
}
//**订单信息列表
export function apShoppingChildOrderList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/list',
		method: 'get',
		params
	})
}

// **订单信息 - 商户名称展开列表 （1-理货（当日）4-理货信息（待理货，加日期筛选）6-历史理货信息）
export function DetailOneList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/DetailOneList',
		method: 'get',
		params
	})
}
//主**订单信息 - (商品名称、半成品名称)展开列表 （ 1-理货（当日）4-理货信息（待理货，加日期筛选）6-历史理货信息）
export function commodityList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/commodityList',
		method: 'get',
		params
	})
}
// **订单信息 - 商户名称展开列表 （ 2-发货（当日）3-待取货订单信息  5-订单信息（待处理） 7-历史订单信息）
export function DetailTwoList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/DetailTwoList',
		method: 'get',
		params
	})
}
//**订单详情 -  （ 2-发货（当日）3-待取货订单信息  5-订单信息（待处理） 7-历史订单信息）
export function apShoppingorderDetail(params) {
	return request({
		url: '/bus/apShoppingChildOrder/orderDetail',
		method: 'get',
		params
	})
}
// 子**订单信息 - (商品名称、半成品名称)展开列表 （ 1-理货（当日）4-理货信息（待理货，加日期筛选）6-历史理货信息）
export function commoditySpecsList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/commoditySpecsList',
		method: 'get',
		params
	})
}
//**理货操作
export function compute(data) {
	return request({
		url: '/bus/apShoppingChildOrder/compute',
		method: 'post',
		data
	})
}
//**发货操作
export function delivery(data) {
	return request({
		url: '/bus/apShoppingChildOrder/delivery',
		method: 'post',
		data
	})
}
//**作废操作
export function cance(data) {
	return request({
		url: '/bus/apShoppingChildOrder/cance',
		method: 'post',
		data
	})
}
// **待取货 （当日）
export function awaitingPickupList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/awaitingPickupList',
		method: 'get',
		params
	})
}
// **待取货 （当日）展开1
export function awaitingPickupTwoList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/awaitingPickupTwoList',
		method: 'get',
		params
	})
}
// 待取货 （当日）展开2 
export function awaitingPickupThreeList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/awaitingPickupThreeList',
		method: 'get',
		params
	})
}
// 待取货 （当日）展开3 
export function awaitingPickupFourList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/awaitingPickupFourList',
		method: 'get',
		params
	})
}
// 待取货 （当日）展开4
export function awaitingPickupFiveList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/awaitingPickupFiveList',
		method: 'get',
		params
	})
}
// **线路筛选
export function lineSelectList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/lineSelectList',
		method: 'get',
		params
	})
}
// **待到货  （1 - 待到货状态）
export function arriveList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/arriveList',
		method: 'get',
		params
	})
}
// **待到货 （1- 待到货状态）展开1
export function arriveTwoList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/arriveTwoList',
		method: 'get',
		params
	})
}
// **待到货 1- （待到货状态）  展开2 
export function arriveThreeList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/arriveThreeList',
		method: 'get',
		params
	})
}
// **待取货 1-（待到货状态） 展开3
export function arriveFourList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/arriveFourList',
		method: 'get',
		params
	})
}
// **待取货 1-（带到货状态） 展开4 
export function arriveFiveList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/arriveFiveList',
		method: 'get',
		params
	})
}
// **待取货 1- 详情
export function awaitingPickupDetailList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/awaitingPickupDetailList',
		method: 'get',
		params
	})
}
//**配送订单 - 取货操作
export function pickUpGoods(data) {
	return request({
		url: '/bus/apShoppingChildOrder/pickUpGoods',
		method: 'post',
		data
	})
}
//**配送订单 - 到货操作
export function arriveGoods(data) {
	return request({
		url: '/bus/apShoppingChildOrder/arriveGoods',
		method: 'post',
		data
	})
}
//**配送订单 - 作废操作 
export function deliveryGoodsCance(data) {
	return request({
		url: '/bus/apShoppingChildOrder/deliveryGoodsCance',
		method: 'post',
		data
	})
}
// 打印子订单
export function printChildOrder(params) {
	return request({
		url: '/bus/print/printChildOrder',
		method: 'get',
		params
	})
}
//   打印子订单 （带线路信息）
export function printChildOrderLineInfo(params) {
	return request({
		url: '/bus/print/printChildOrderLineInfo',
		method: 'get',
		params
	})
}
//   打印主订单
export function printMainOrderNoChildOrder(params) {
	return request({
		url: '/bus/print/printMainOrderNoChildOrder',
		method: 'get',
		params
	})
}
// 获取 子订单配送信息
export function getMerchantLineDetail(params) {
	return request({
		url: '/bus/apShoppingChildOrder/getMerchantLineDetail',
		method: 'get',
		params
	})
}
// **订单中转（到货） 1-当日   2- 待处理  3 - 历史
export function orderTransferMerchantList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/orderTransferMerchantList',
		method: 'get',
		params
	})
}
// **订单中转（到货） 1-当日   2- 待处理  3 - 历史(展开1)
export function orderTransferList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/orderTransferList',
		method: 'get',
		params
	})
}
// **订单中转（到货） 1-当日   2- 待处理  3 - 历史  （展开2）
export function orderTransferTwoList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/orderTransferTwoList',
		method: 'get',
		params
	})
}
// **订单中转（到货） 1-当日   2- 待处理  3 - 历史  （展开3）
export function orderTransferThreeList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/orderTransferThreeList',
		method: 'get',
		params
	})
}
// **订单中转（到货） 位置切换
export function changeOptPosition(data) {
	return request({
		url: '/bus/apShoppingChildOrder/changeOptPosition',
		method: 'post',
		data
	})
}
// ****客户服务（分拣/入库） 1-当日   2- 待处理  3 - 历史 
export function customServiceSortingList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/customServiceSortingList',
		method: 'get',
		params
	})
}
// **客户服务（分拣/入库） 1-当日   2- 待处理  3 - 历史 (展开1) 
export function customServiceSortingTwoList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/customServiceSortingTwoList',
		method: 'get',
		params
	})
}
// **客户服务（分拣/入库） 1-当日   2- 待处理  3 - 历史 (展开2) 
export function customServiceSortingThreeList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/customServiceSortingThreeList',
		method: 'get',
		params
	})
}
//**客户服务门店 入库操作（子订单纬度）
export function childOrderInStore(data) {
	return request({
		url: '/bus/apShoppingChildOrder/childOrderInStore',
		method: 'post',
		data
	})
}
//**客户服务门店- 分拣完成-操作（主订单纬度）
export function orderInSortingFinished(data) {
	return request({
		url: '/bus/apShoppingChildOrder/orderInSortingFinished',
		method: 'post',
		data
	})
}
//**客户服务门店- 核销-操作（主订单纬度） 
export function orderWriteOff(data) {
	return request({
		url: '/bus/apShoppingChildOrder/orderWriteOff',
		method: 'post',
		data
	})
}
// **客户服务（入库） 1-当日   2- 待处理  3 - 历史 ******商户列表
export function customServiceInStoreTwoList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/customServiceInStoreTwoList',
		method: 'get',
		params
	})
}
// **客户服务（入库） 1-当日   2- 待处理  3 - 历史 ****** 子订单信息 
export function customServiceInStoreThreeList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/customServiceInStoreThreeList',
		method: 'get',
		params
	})
}
//**客户服务 - 作废操作  
export function customServiceCance(data) {
	return request({
		url: '/bus/apShoppingChildOrder/customServiceCance',
		method: 'post',
		data
	})
}
//**客户服务门店- 核销核验-操作（主订单纬度）(记得加权限)
export function orderNumCheck(data) {
	return request({
		url: "/bus/apShoppingChildOrder/orderNumCheck",
		method: "post",
		data,
	});
}
// **客户服务（入库第一层） 1-当日   2- 待处理  3 - 历史  
export function customServiceInStoreOneList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/customServiceInStoreOneList',
		method: 'get',
		params
	})
}
// **客户服务（核销第一层） 1-当日   2- 待处理  3 - 历史    
export function customServiceWriteOffOneList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/customServiceWriteOffOneList',
		method: 'get',
		params
	})
}
// **客户服务（核销第二层） 1-当日   2- 待处理  3 - 历史 (展开1)   
export function customServiceWriteOffTwoList(params) {
	return request({
		url: '/bus/apShoppingChildOrder/customServiceWriteOffTwoList',
		method: 'get',
		params
	})
}
// @@生成我的分销二维码（商家端）
export function myDistributionCode(params) {
	return request({
		url: '/bus/my/myDistributionCode/' + params,
		method: 'get',
		responseType: 'arraybuffer',
		params
	})
}
// @@我的粉丝（商家端）
export function getFansList(params) {
	return request({
		url: '/bus/my/getFansList',
		method: 'get',
		params
	})
}
// //@@扫码绑定上级  (商家端)
// export function orderNumCheck(data) {
// 	return request({
// 		url: "/bus/apShoppingChildOrder/compute",
// 		method: "post",
// 		data,
// 	});
// }
// @@我的粉丝 - 列表（商家端）
export function getFansOrderList(params) {
	return request({
		url: '/bus/my/getFansOrderList',
		method: 'get',
		params
	})
}
// **中转订单 - 确认到货操作
export function confirmArrivalGoods(data) {
	return request({
		url: '/bus/apShoppingChildOrder/confirmArrivalGoods',
		method: 'post',
		data
	})
}
// @@我的佣金（商家端）
export function getCommissionList(params) {
	return request({
		url: '/bus/my/getCommissionList',
		method: 'get',
		params
	})
}
// @@我的优惠金卡 - 列表（商家端） 
export function getMyDiscountGoldList(params) {
	return request({
		url: '/bus/my/getMyDiscountGoldList',
		method: 'get',
		params
	})
}
// @@领取优惠金卡（商家端）  
export function receiveDiscountGold(data) {
	return request({
		url: '/bus/discountGold/receiveDiscountGold',
		method: 'post',
		data
	})
}
// @@我的优惠金卡 - 详情（商家端）
export function getMyDiscountGoldCardDetail(params) {
	return request({
		url: '/bus/my/getMyDiscountGoldCardDetail',
		method: 'get',
		params
	})
}
// 查询我的优惠金卡使用详情
export function getMyDiscountGoldCardUseDetail(params) {
	return request({
		url: '/bus/my/getMyDiscountGoldCardUseDetail',
		method: 'get',
		params
	})
}
//获取优惠金卡兑换码
export function getDiscountGoldExchangeCode(params) {
	return request({
		url: `/bus/my/getDiscountGoldExchangeCode`,
		method: 'get',
		params
	})
}
//查询已经被分发优惠金卡的流转记录
export function getMyDiscountGoldCardPathDetail(params) {
	return request({
		url: `/bus/my/getMyDiscountGoldCardPathDetail`,
		method: 'get',
		params
	})
}
//获取优惠金分发兑换码
export function getDiscountGoldGrantCode(params) {
	return request({
		url: `/bus/discountGold/getDiscountGoldGrantCode`,
		method: 'get',
		params
	})
}
//查询我的优惠金卡佣金
export function myDiscountGoldCommission(params) {
	return request({
		url: `/bus/my/myDiscountGoldCommission`  ,
		method: 'get',
		params
	})
}
//@@我的优惠金卡 - 我的优惠金卡、粉丝数量（商家端）  
export function getCustomerInfo(params) {
	return request({
		url: `/bus/my/getCustomerInfo`  ,
		method: 'get',
		params
	})
}
//## 提现操作
export function withdrawalOperation(data) {
	return request({
		url: `/bus/my/withdrawalOperation`,
		method: 'post',
		data
	})
}
//** 佣金提取记录
export function getWithdrawRecordList(params) {
	return request({
		url: `/bus/my/getWithdrawRecordList`,
		method: 'get',
		params
	})
}

