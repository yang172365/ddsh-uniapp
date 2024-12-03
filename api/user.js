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

// 修改头像
export function updateAvatar(file) {
	const data = {
		avatarfile: file
	}
	console.log(data, 'dd')
	return request({
		'url': '/system/user/profile/avatar',
		'data': data,
		header: {
			// 'content-type': 'multipart/form-data',
			'content-type': 'application/x-www-form-urlencoded'
		},
		method: 'post',
		timeout: 20000
	})
}