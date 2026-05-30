<template>
	<view>
		<CustomTabBar :current="0" />
	</view>
</template>
<script>
	import CustomTabBar from '@/components/CustomTabBar.vue';
	export default {
		data() {
			return {

			}
		},
		components: {
			CustomTabBar
		},
	}
</script>