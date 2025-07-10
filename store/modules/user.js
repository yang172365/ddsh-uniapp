import config from '@/config'
import storage from '@/utils/storage'
import {
	login,
	logout,
	getInfo
} from '@/api/login'
import {
	updatePwd,
	updateUser,
	getUserClassList
} from '@/api/user'
import {
	getToken,
	setToken,
	removeToken
} from '@/utils/auth'

const baseUrl = config.baseUrl

const user = {
	state: {
		token: getToken(),
		roles: storage.get('roles') || '',
		permissions: storage.get('permissions') || '',
		roleId: storage.get('roleId') || '',
		sysRole: storage.get('sysRole') || {},
		sysUserClassVo: storage.get('sysUserClassVo') || {},
		userData: (storage.get('userData') && JSON.parse(storage.get('userData'))) || {},
		userClass: (storage.get('userClass') && JSON.parse(storage.get('userClass'))) || [],
		mainType: storage.get('mainType') || '',
	},

	mutations: {
		SET_TOKEN: (state, token) => {
			state.token = token
		},
		SET_USER_DATA: (state, userData) => {
			state.userData = userData
			storage.set('userData', JSON.stringify(userData))
		},
		SET_ROLES: (state, roles) => {
			state.roles = roles
			storage.set('roles', roles)
		},
		SET_SYSROLES: (state, sysRole) => {
			state.sysRole = sysRole
			storage.set('sysRole', sysRole)
		},
		SET_SYSUSERCLASSVO: (state, sysUserClassVo) => {
			state.sysUserClassVo = sysUserClassVo
			storage.set('sysUserClassVo', sysUserClassVo)
		},
		SET_ROLE_ID: (state, roleId) => {
			state.roleId = roleId
			storage.set('roleId', roleId)
		},
		SET_USER_CLASS: (state, userClass) => {
			state.userClass = userClass
			storage.set('userClass', JSON.stringify(userClass))
		},
		SET_PERMISSIONS: (state, permissions) => {
			state.permissions = permissions
			storage.set('permissions', permissions)
		},
		SET_MAIN_TYPE: (state, mainType) => {
			state.mainType = mainType
			storage.set('mainType', mainType)
		},
	},

	actions: {
		// 登录
		Login({
			commit
		}, userInfo) {
			const username = userInfo.username.trim()
			const password = userInfo.password
			const code = userInfo.code
			const uuid = userInfo.uuid
			return new Promise((resolve, reject) => {
				login(username, password, code, uuid).then(res => {
					setToken(res.token)
					commit('SET_TOKEN', res.token)
					resolve()
				}).catch(error => {
					reject(error)
				})
			})
		},

		// 获取用户信息
		GetInfo({
			commit,
			state
		}) {
			return new Promise((resolve, reject) => {
				getInfo().then(res => {
					const user = res.user
					if (res.roles && res.roles.length > 0) {
						commit('SET_ROLES', res.roles)
						commit('SET_SYSROLES', res.sysRole)
						commit('SET_PERMISSIONS', res.permissions)
						commit('SET_SYSUSERCLASSVO', res.sysUserClassVo)
					} else {
						commit('SET_PERMISSIONS', res.permissions)
						commit('SET_ROLES', ['ROLE_DEFAULT'])
					}
					commit('SET_SYSROLES', res.sysRole)
					// console.log(res.roles, 'sss', res.permissions)
					commit('SET_USER_DATA', user)
					commit('SET_MAIN_TYPE', res.sysRole.mainType)
					resolve(res)
				}).catch(error => {
					reject(error)
				})
			})
		},

		// 获取用户身份
		GetUserClass({
			commit,
			state
		}) {
			return new Promise((resolve, reject) => {
				getUserClassList().then(res => {
					commit('SET_USER_CLASS', res.userClassVos)
					commit('SET_ROLE_ID', res.selRoleId)
					console.log(res, 'userClass 2', this.userClass)
					resolve(res)
				}).catch(error => {
					reject(error)
				})
			})
		},

		// 切换用户身份
		SwitchUserClass({
			commit,
			state
		}) {
			return new Promise((resolve, reject) => {
				this.dispatch('GetInfo').then(res => {
					this.dispatch('GetUserClass').then(res => {
						resolve(true)
					}).catch(error => {
						reject(error)
					})
				}).catch(error => {
					reject(error)
				})
			})
		},

		// 修改密码
		UpdatePwd({
			commit
		}, state) {
			const oldPassword = state.oldPassword
			const newPassword = state.newPassword
			return new Promise((resolve, reject) => {
				console.log(oldPassword, newPassword)
				updatePwd(oldPassword, newPassword).then(res => {
					this.dispatch('LogOut')
					resolve(res)
				}).catch(error => {
					reject(error)
				})
			})
		},

		// 修改个人信息
		UpdateUser({
			commit
		}, state) {
			const nickName = state.nickName
			const phonenumber = state.phonenumber
			const email = state.email
			const sex = state.sex
			return new Promise((resolve, reject) => {
				console.log(nickName, phonenumber, email, sex)
				updateUser(nickName, phonenumber, email, sex).then(res => {
					resolve(res)
				}).catch(error => {
					reject(error)
				})
			})
		},

		// 退出系统
		LogOut({
			commit,
			state
		}) {
			return new Promise((resolve, reject) => {
				logout(state.token).then(() => {
					commit('SET_TOKEN', '')
					commit('SET_USER_DATA', {})
					commit('SET_ROLES', [])
					commit('SET_SYSROLES', {})
					commit('SET_SYSUSERCLASSVO', {})
					commit('SET_PERMISSIONS', [])
					removeToken()
					storage.clean()
					resolve()
				}).catch(error => {
					reject(error)
				})
			})
		}
	}
}

export default user