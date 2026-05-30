<template>
	<view class="canvaqr">
		<image :src="avatar" style="width: 80vw;height: auto;" mode="widthFix"></image>
	</view>
</template>

<script>
	import {
		myDistributionCode,
	} from "@/api/system/userOrder"
	export default {
		data() {
			return {
				avatar: '',
			}
		},
		onLoad() {
			console.log('aaaaa',this.$store.state);
			myDistributionCode(this.$store.state.user.mainType==1?4:3).then(res => {
				console.log('res',res);
				const base64 = uni.arrayBufferToBase64(res);
				const qrcodeUrl = `data:image/png;base64,${base64}`;
				this.avatar = qrcodeUrl
			}).catch(rev => {
			})
		}
	}
</script>

<style>
	page {
		background-color: #fff;
	}
</style>
<style lang="scss" scoped>
	.canvaqr {
		display: grid;
		place-items: center;
		height: 100vh;
	}
</style>