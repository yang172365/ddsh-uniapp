const storage = {
	set: function(key, data) {
		uni.setStorageSync(key, data)
		// console.log('set', key, data);
	},
	get: function(key) {
		if (key !== '' && key !== undefined && key !== null) {
			console.log(key, 'get');
			const res = uni.getStorageSync(key)
			// console.log('get', res);
			return res
		} else {
			return ''
		}
	},
	remove: function(key) {
		uni.removeStorageSync(key)
	},
	clean: function() {
		uni.clearStorageSync()
	}
}

export default storage