<template>
	<view class="">
		1
	</view>
</template>

<script>
	import {
		getMyDiscountGoldCardDetail,
	} from "@/api/system/userOrder"
	export default{
		data(){
			return{
				query:{
					pageNum: 1,
					pageSize: 10,
					discountGoldCreateId: '',
					queryType: '',
				}
			}
		},
		onLoad(op) {
			this.query.discountGoldCreateId = op.discountGoldCreateId
			this.query.queryType = op.queryType
			this.fncgetMyDiscountGoldCardDetail()
		},
		methods:{
			fncgetMyDiscountGoldCardDetail(){
				getMyDiscountGoldCardDetail(this.query).then(res=>{
					console.log('res',res);
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
</style>