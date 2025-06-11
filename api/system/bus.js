import request from '@/utils/request'
// 查询用户个人信息
export function commodityMerchantList(params) {
	return request({
		url: '/bus/commodityMerchant/list',
		method: 'get',
		params
	})
}
//商品二级类目查询
export function levelTwoTreeData(params) {
	return request({
		url: '/bus/commodityCategory/levelTwoTreeData/' + params,
		method: 'get',
	})
}

// 根据字典类型查询字典数据信息
export function getDicts(dictType) {
	return request({
		url: '/system/dict/data/type/' + dictType,
		method: 'get'
	})
}
//同步商家商品
export function syncCommodityPlatformCommodityMerchant(data) {
	return request({
		url: '/bus/commodityMerchant/syncCommodityPlatform/' + data,
		method: 'put',
	})
}
//删除商家商品
export function removeCommodityMerchant(params) {
	return request({
		url: '/bus/commodityMerchant/remove/' + params,
		method: 'delete',
	})
}
//查询规格
export function getInfoByCommodityMerchantId(params) {
    return request({
        url: '/bus/commodityMerchantSpecs/getInfoByCommodityMerchantId/' + params,
        method: 'get',
    })
}
//查询单个规格
export function commodityMerchantSpecsGetInfoBySpecsId(params) {
    return request({
        url: '/bus/commodityMerchantSpecs/getInfoBySpecsId/' + params,
        method: 'get',
    })
}
//查询粉丝列表
export function getFansList(params) {
	return request({
		url: `/app/customer/getFansList`,
		method: 'get',
		params
	})
}
//修改平台商家商品锁定状态
export function editLockCommodityMerchant(data) {
  return request({
    url: "/bus/commodityMerchant/editLock",
    method: "put",
    data,
  });
}
//修改商家商家商品锁定状态
export function editLockCommodityMerchantUser(data) {
  return request({
    url: "/bus/commodityMerchantUser/editLock",
    method: "put",
    data,
  });
}
//规格是否外售
export function commodityMerchantSpecsUpdateSaleElsewhere(data) {
  return request({
    url: "/bus/commodityMerchantSpecs/updateSaleElsewhere",
    method: "put",
    data,
  });
}

//规格是否流转
export function commodityMerchantSpecsUpdateCirculation(data) {
  return request({
    url: "/bus/commodityMerchantSpecs/updateCirculation",
    method: "put",
    data,
  });
}

//规格是否上下架
export function commodityMerchantSpecsUpdateShelves(data) {
  return request({
    url: "/bus/commodityMerchantSpecs/updateShelves",
    method: "put",
    data,
  });
}

//规格是否产地直供
export function commodityMerchantSpecsUpdateDirectly(data) {
  return request({
    url: "/bus/commodityMerchantSpecs/updateDirectly",
    method: "put",
    data,
  });
}

// 修改菜品是否外售
export function foodSemiFinishedEditSaleElsewhere(data) {
  return request({
    url: "/bus/foodSemiFinished/editSaleElsewhere",
    method: "put",
    data,
  });
}
//修改商家商品
export function editCommodityMerchant(data) {
  return request({
    url: "/bus/commodityMerchant/edit",
    method: "put",
    data,
  });
}
//删除规格
export function commodityMerchantSpecsRemoveSpecsOne(params) {
  return request({
    url: "/bus/commodityMerchantSpecs/removeSpecsOne/" + params,
    method: "delete",
  });
}
//平台商家商品入库状态
export function editInStorageCommodityMerchant(data) {
  return request({
    url: "/bus/commodityMerchant/editInStorage",
    method: "put",
    data,
  });
}
//平台商家商品上下架状态
export function editShelvesCommodityMerchant(data) {
  return request({
    url: "/bus/commodityMerchant/editShelves",
    method: "put",
    data,
  });
}
//平台商家商品流转状态
export function editCirculationStatusCommodityMerchant(data) {
  return request({
    url: "/bus/commodityMerchant/editCirculationStatus",
    method: "put",
    data,
  });
}
//平台商家商品外售状态
export function editSaleElsewhereCommodityMerchant(data) {
  return request({
    url: "/bus/commodityMerchant/editSaleElsewhere",
    method: "put",
    data,
  });
}

//删除办成品规格
export function commodityMerchantSpecsRemoveSpecsFive(params) {
  return request({
    url: "/bus/commodityMerchantSpecs/removeSpecsFive/" + params,
    method: "delete",
  });
}
//规格关闭特价
export function commodityMerchantSpecsCloseSpecialPrice(data) {
  return request({
    url: "/bus/commodityMerchantSpecs/closeSpecialPrice/" + data,
    method: "put",
  });
}
//修改规格基础信息
export function commodityMerchantSpecsUpdateBaseSpecs(data) {
  return request({
    url: "/bus/commodityMerchantSpecs/updateBaseSpecs",
    method: "put",
    data,
  });
}
//修改规格信息
export function commodityMerchantSpecsUpdateSpecsInfo(data) {
  return request({
    url: "/bus/commodityMerchantSpecs/updateSpecsInfo",
    method: "put",
    data,
  });
}
//修改规格运营方式
export function commodityMerchantSpecsUpdateSpecsSaleType(data) {
  return request({
    url: "/bus/commodityMerchantSpecs/updateSpecsSaleType",
    method: "put",
    data,
  });
}
//设置预售
export function updateStockPresale(data) {
  return request({
    url: "/bus/commodityMerchantSpecs/updateStockPresale",
    method: "put",
    data,
  });
}
//规格设置库存
export function commodityMerchantSpecsUpdateStock(data) {
  return request({
    url: "/bus/commodityMerchantSpecs/updateStock",
    method: "put",
    data,
  });
}

//增加规格库存
export function commodityMerchantSpecsAddStock(data) {
  return request({
    url: "/bus/commodityMerchantSpecs/addStock",
    method: "put",
    data,
  });
}

//减少规格库存
export function commodityMerchantSpecsReduceStock(data) {
  return request({
    url: "/bus/commodityMerchantSpecs/reduceStock",
    method: "put",
    data,
  });
}

//规格设置特价
export function commodityMerchantSpecsUpdateSpecialPrice(data) {
  return request({
    url: "/bus/commodityMerchantSpecs/updateSpecialPrice",
    method: "put",
    data,
  });
}
//商家商品 初始化规格
export function commodityMerchantSpecsSpecsInitOne(params) {
  return request({
    url: "/bus/commodityMerchantSpecs/specsInitOne/" + params,
    method: "get",
  });
}
//新增规格
export function commodityMerchantSpecsAddSpecsOne(data) {
  return request({
    url: "/bus/commodityMerchantSpecs/addSpecsOne",
    method: "post",
    data,
  });
}

//新增规格-半成品
export function commodityMerchantSpecsAddSpecsFive(data) {
  return request({
    url: "/bus/commodityMerchantSpecs/addSpecsFive",
    method: "post",
    data,
  });
}
//平台商家半成品
export function foodSemiFinishedList(params) {
  return request({
    url: "/bus/foodSemiFinished/list",
    method: "get",
    params,
  });
}
//删除平台商家半成品
export function deleteFoodSemiFinished(params) {
  return request({
    url: "/bus/foodSemiFinished/delete/" + params,
    method: "delete",
  });
}
//平台商家半成品修改
export function foodSemiFinishedEdit(data) {
  return request({
    url: "/bus/foodSemiFinished/edit",
    method: "put",
    data,
  });
}
//平台商家半成品上下架
export function foodSemiFinishedEditShelves(data) {
  return request({
    url: "/bus/foodSemiFinished/editShelves",
    method: "put",
    data,
  });
}
//平台半成品是否流转
export function foodSemiFinishedEditCirculationStatus(data) {
  return request({
    url: "/bus/foodSemiFinished/editCirculationStatus",
    method: "put",
    data,
  });
}
//平台商家菜品查询
export function semiFinishedList(params) {
  return request({
    url: "/bus/foodMerchant/list",
    method: "get",
    params,
  });
}
//删除平台商家菜品
export function removeSemiFinished(params) {
  return request({
    url: "/bus/foodMerchant/remove/" + params,
    method: "delete",
  });
}
//新增平台商家半成品
export function addFoodSemiFinished(data) {
  return request({
    url: "/bus/foodSemiFinished/add",
    method: "post",
    data,
  });
}
//平台商家菜品半成品入库状态
export function semiFinishedEditInStorage(data) {
  return request({
    url: "/bus/foodMerchant/editInStorage",
    method: "put",
    data,
  });
}
//商家商家半成品
export function foodSemiFinishedUserList(params) {
  return request({
    url: "/bus/foodSemiFinishedUser/list",
    method: "get",
    params,
  });
}
//删除商家商家半成品
export function deleteFoodSemiFinishedUser(params) {
  return request({
    url: "/bus/foodSemiFinishedUser/delete/" + params,
    method: "delete",
  });
}
//商家商家半成品修改
export function foodSemiFinishedUserEdit(data) {
  return request({
    url: "/bus/foodSemiFinishedUser/edit",
    method: "put",
    data,
  });
}
//商家商家半成品上下架
export function foodSemiFinishedUserEditShelves(data) {
  return request({
    url: "/bus/foodSemiFinishedUser/editShelves",
    method: "put",
    data,
  });
}
//商家半成品是否外售
export function foodSemiFinishedUserEditSaleElsewhere(data) {
  return request({
    url: "/bus/foodSemiFinishedUser/editSaleElsewhere",
    method: "put",
    data,
  });
}

//商家半成品是否流转
export function foodSemiFinishedUserEditCirculationStatus(data) {
  return request({
    url: "/bus/foodSemiFinishedUser/editCirculationStatus",
    method: "put",
    data,
  });
}
//商家商家菜品查询
export function foodMerchantUserList(params) {
  return request({
    url: "/bus/foodMerchantUser/list",
    method: "get",
    params,
  });
}
//删除商家商家菜品
export function removeFoodMerchantUser(params) {
  return request({
    url: "/bus/foodMerchantUser/remove/" + params,
    method: "delete",
  });
}
//新增商家商家半成品
export function addFoodSemiFinishedUser(data) {
  return request({
    url: "/bus/foodSemiFinishedUser/add",
    method: "post",
    data,
  });
}
//商家商家菜品半成品入库状态
export function foodMerchantUserEditInStorage(data) {
  return request({
    url: "/bus/foodMerchantUser/editInStorage",
    method: "put",
    data,
  });
}
//查询商家商家商品
export function commodityMerchantUserList(params) {
  return request({
    url: "/bus/commodityMerchantUser/list",
    method: "get",
    params,
  });
}
//商家商家商品流转状态
export function editCirculationStatusCommodityMerchantUser(data) {
  return request({
    url: "/bus/commodityMerchantUser/editCirculationStatus",
    method: "put",
    data,
  });
}
//商家商家商品外售状态
export function editSaleElsewhereCommodityMerchantUser(data) {
  return request({
    url: "/bus/commodityMerchantUser/editSaleElsewhere",
    method: "put",
    data,
  });
}
//商家商家商品入库状态
export function editInStorageCommodityMerchantUser(data) {
  return request({
    url: "/bus/commodityMerchantUser/editInStorage",
    method: "put",
    data,
  });
}
//商家商家商品上下架状态
export function editShelvesCommodityMerchantUser(data) {
  return request({
    url: "/bus/commodityMerchantUser/editShelves",
    method: "put",
    data,
  });
}