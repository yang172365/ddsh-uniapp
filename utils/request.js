import store from '@/store'
import config from '@/config'
import {
	getToken
} from '@/utils/auth'
import errorCode from '@/utils/errorCode'
import {
	toast,
	showConfirm,
	tansParams
} from '@/utils/common'

let timeout = 10000
let baseUrl = config.baseUrl
console.log('process.env', process.env);
// const baseUrl = process.env.VUE_APP_API_BASE_URL;
const request = config => {
	// 是否需要设置 token
	const isToken = (config.headers || {}).isToken === false
	config.header = config.header || {}
	if (getToken() && !isToken) {
		config.header['Authorization'] = 'Bearer ' + getToken()
	}
	// get请求映射params参数
	if (config.params) {
		let url = config.url + '?' + tansParams(config.params)
		url = url.slice(0, -1)
		config.url = url
	}
	const requestConfig = {
		method: config.method || 'get',
		timeout: config.timeout || timeout,
		// url:  'https://www.zhuididao.com/prod-api' + config.url,
		url: (process.env.NODE_ENV == 'development' ? '/api' : baseUrl) + config.url,
		// url:  '/api' + config.url,
		// url:  baseUrl + config.url,
		data: config.data,
		header: config.header,
		dataType: 'json',
	};
	if (config.responseType) {
		requestConfig.responseType = config.responseType;
	}
	// uni.showLoading({
	// 	title: '加载中',
	// 	mask: true
	// });
	return new Promise((resolve, reject) => {
		uni.request({...requestConfig}).then(response => {
				console.log('response', response);
				// console.log(response, 'request-success', baseUrl + config.url)
				let [error, res] = response
				const code = res.data.code || 200
				const msg = errorCode[code] || res.data.msg || errorCode['default']
				// console.log(error, 'ss', res, Boolean(error), Boolean(res && (res.statusCode === 500 || res.data.code === 500)))
				// uni.hideLoading();
				if (error) {
					toast(msg)
					reject('后端接口连接异常')
					return
				}
				if (res && (res.statusCode === 500 || res.data.code === 500)) {
					toast(msg)
					reject(res.data.msg || '后端接口连接异常')
					return
				}
				if (code === 401) {
					showConfirm('登录状态已过期，您可以继续留在该页面，或者重新登录?').then(res => {
						if (res.confirm) {
							store.dispatch('LogOut').then(res => {
								uni.reLaunch({
									url: '/pages/login'
								})
							})
						}
					})
					reject('无效的会话，或者会话已过期，请重新登录。')
				} else if (code === 500) {
					toast(msg)
					reject('500')
				} else if (code !== 200) {
					toast(msg)
					reject(code)
				}
				if (requestConfig.responseType){
					function utf8ArrayBufferToString(buffer) {
						const bytes = new Uint8Array(buffer);
						let str = '';
						let i = 0;
						while (i < bytes.length) {
							let c = bytes[i++];
							if (c < 0x80) {
								// 单字节字符
								str += String.fromCharCode(c);
							} else if (c < 0xe0) {
								// 双字节字符
								const c2 = bytes[i++];
								str += String.fromCharCode(((c & 0x1f) << 6) | (c2 & 0x3f));
							} else if (c < 0xf0) {
								// 三字节字符
								const c2 = bytes[i++];
								const c3 = bytes[i++];
								str += String.fromCharCode(((c & 0x0f) << 12) | ((c2 &
									0x3f) << 6) | (c3 & 0x3f));
							} else {
								// 四字节字符（如 emoji）
								const c2 = bytes[i++];
								const c3 = bytes[i++];
								const c4 = bytes[i++];
								const codePoint = ((c & 0x07) << 18) | ((c2 & 0x3f) << 12) |
									((c3 & 0x3f) << 6) | (c4 & 0x3f);
								// 使用 fromCodePoint 处理大于 0xFFFF 的字符
								str += String.fromCodePoint(codePoint);
							}
						}
						return str;
					}
					const arrayBuffer = res.data;
					console.log('arrayBuffer',arrayBuffer);
					let data;
					try {
						// 尝试解析 JSON 数据
						data = JSON.parse(utf8ArrayBufferToString(arrayBuffer));
					} catch (error) {
						// 捕获解析错误
						console.error('Error parsing JSON:', error);
						// 设置一个默认值或进行其他处理
						data = {
							code: 200
						}; // 或者你可以设置一个默认值，例如一个空对象
					}
					if (data.code != 200) {
						uni.showModal({
							title: data.msg,
							icon: 'none',
							showCancel: false,
							success() {
								uni.navigateBack()
							}
						})
					}
				}
				resolve(res.data)
			})
			.catch(error => {
				// console.log(error, 'request-error')
				// uni.hideLoading();
				let {
					message
				} = error
				toast(message)
				if (message === 'Network Error') {
					message = '后端接口连接异常'
				} else if (message.includes('timeout')) {
					message = '系统接口请求超时'
				} else if (message.includes('Request failed with status code')) {
					message = '系统接口' + message.substr(message.length - 3) + '异常'
				}
				toast(message)
				reject(error)
			})
	})
}

export default request