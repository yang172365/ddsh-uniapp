<template>
	<view class="canvaqr">
		1234124124124124
	</view>
</template>

<script>
	import {
		getFansList,
		getFansOrderList
	} from "@/api/system/userOrder"
	export default {
		data() {
			return {
				form:{
					pageNum:1,
					pageSize:10
				}
			}
		},
		onLoad() {
		
		},
		methods:{
			getFansList(){
				
			}
		}
	}
</script>


<style lang="scss" scoped>
	.canvaqr {
		display: grid;
		place-items: center;
		height: 100vh;
	}
</style>