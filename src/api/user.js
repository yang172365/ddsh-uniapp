import request from '@/utils/request'

// 修改密码
export function updatePwd(oldPassword, newPassword) {
	const data = {
		oldPassword,
		newPassword
	}
	return request({
		'url': '/system/user/profile/updatePwd',
		'data': data,
		method: 'put',
		timeout: 20000
	})
}

// 修改个人信息
export function updateUser(nickName, phonenumber, email, sex) {
	const data = {
		nickName,
		phonenumber,
		email,
		sex
	}
	return request({
		'url': '/system/user/profile',
		'data': data,
		method: 'put',
		timeout: 20000
	})
}

// 获取身份
export function getUserClassList() {
	return request({
		'url': '/getUserClassList',
		method: 'get',
		timeout: 20000
	})
}

// 获取类型
export function getMainType() {
	return request({
		'url': '/system/dict/data/type/main_type',
		method: 'get',
		timeout: 20000
	})
}
export function getMerchantType() {
	return request({
		'url': '/system/dict/data/type/merchant_type',
		method: 'get',
		timeout: 20000
	})
}
export function getOperateMode() {
	return request({
		'url': '/system/dict/data/type/operate_mode',
		method: 'get',
		timeout: 20000
	})
}
export function getDeptDataScope() {
	return request({
		'url': '/system/dict/data/type/dept_data_scope',
		method: 'get',
		timeout: 20000
	})
}
export function getPostDataScope() {
	return request({
		'url': '/system/dict/data/type/post_data_scope',
		method: 'get',
		timeout: 20000
	})
}

// 切换身份
export function changeRole(classId) {
	console.log(classId, '11')
	return request({
		'url': '/changeRole',
		method: 'post',
		data: classId + '',
		timeout: 20000
	})
}
