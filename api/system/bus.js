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