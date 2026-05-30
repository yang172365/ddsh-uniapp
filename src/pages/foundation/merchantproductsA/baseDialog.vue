<template>
	<view class="">
		<u-popup :show="tidyshow" @close="tidyclose" @open="tidyopen" mode="center" :round="20">
			<view class="tidybox">
				<view class="inp">
					规格类型:{{queryupdate.specsType==1?'基础规格':'销售规格'}}
				</view>
				<view class="inp">
					规格名称:
					<u--input style="margin-top: 10rpx;" v-model="queryupdate.specsName" placeholder="请输入规格名称"
						border="surround"></u--input>
				</view>
				<view class="inp" v-if="queryupdate.specsType==2">
					规格:
					<u-radio-group v-model="queryupdate.moreSpecs" placement="row" style="margin-top: 10rpx;">
						<u-radio :customStyle="{marginBottom: '8px'}" activeColor="#e52309"
							v-for="(item, index) in moreSpecslist" :key="index" :label="item.label" :name="item.name">
						</u-radio>
					</u-radio-group>
				</view>
				<view class="inp">
					规格图:
					<u-upload :fileList="listImg" @afterRead="afterReadlistImg" name="1" @delete="deletePiclistImg"
						:previewFullImage="true" multiple :maxCount="1"></u-upload>
				</view>
				<view class="inp">
					备注:
					<view class="" v-for="(itema,index) in queryupdate.remarkList">
						<view
							style="display: flex;justify-content: space-between;align-items: center;margin-top: 30rpx;">
							<u--input style="margin-top: 10rpx;" v-model="itema.remark" placeholder='多个标签请用","隔开'
								border="surround"></u--input>
							<view v-if="index == 0 &&  queryupdate.remarkList && queryupdate.remarkList.length < 5"
								@click="addRemark">
								<svg t="1743213199643" class="icon" viewBox="0 0 1024 1024" version="1.1"
									xmlns="http://www.w3.org/2000/svg" p-id="1457" width="20" height="20">
									<path
										d="M925.696 384q19.456 0 37.376 7.68t30.72 20.48 20.48 30.72 7.68 37.376q0 20.48-7.68 37.888t-20.48 30.208-30.72 20.48-37.376 7.68l-287.744 0 0 287.744q0 20.48-7.68 37.888t-20.48 30.208-30.72 20.48-37.376 7.68q-20.48 0-37.888-7.68t-30.208-20.48-20.48-30.208-7.68-37.888l0-287.744-287.744 0q-20.48 0-37.888-7.68t-30.208-20.48-20.48-30.208-7.68-37.888q0-19.456 7.68-37.376t20.48-30.72 30.208-20.48 37.888-7.68l287.744 0 0-287.744q0-19.456 7.68-37.376t20.48-30.72 30.208-20.48 37.888-7.68q39.936 0 68.096 28.16t28.16 68.096l0 287.744 287.744 0z"
										p-id="1458"></path>
								</svg>
							</view>
							<view v-if="index > 0" @click="deleteRemark(index)">
								<svg t="1743213296456" class="icon" viewBox="0 0 1024 1024" version="1.1"
									xmlns="http://www.w3.org/2000/svg" p-id="2440" width="20" height="20">
									<path
										d="M587.229378 437.990403 580.722174 437.990403 76.975139 437.990403 76.975139 581.918419 580.722174 581.918419 587.229378 581.918419 940.542216 581.918419 940.542216 437.990403Z"
										fill="#272636" p-id="2441"></path>
								</svg>
							</view>
						</view>


					</view>

				</view>
				<view class="inp">
					标签:
					<u--input style="margin-top: 10rpx;" v-model="queryupdate.info1" placeholder='多个标签请用","隔开'
						border="surround"></u--input>
				</view>
				<view class="inp">
					规格顺序
					<u--input style="margin-top: 10rpx;" v-model="queryupdate.specsSort" placeholder="请输入规格顺序"
						border="surround"></u--input>
				</view>
				<view class="action-btn" v-if="!newflag">
					<button @click="tidyshow=false" class="login-btn cu-btn block bg-blue lg round">取消</button>
					<button @click="tidyconC" class="login-btn cu-btn block bg-blue lg round">确定</button>
				</view>
				<view class="action-btn" v-else>
					<button @click="tidyconCB" class="login-btn cu-btn block bg-blue lg round">取消</button>
					<button @click="tidyconCA" class="login-btn cu-btn block bg-blue lg round">下一步</button>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		uploadImgA,
	} from "@/api/system/userOrder.js"
	import {
		commodityMerchantSpecsUpdateBaseSpecs
	} from "@/api/system/bus"
	export default {
		data() {
			return {
				tidyshow: false,
				queryupdate: {},
				listImg: [],
				moreSpecslist:[{
					name: 1,
					label: '默认规格'
				}, {
					name: 2,
					label: '不是默认规格'
				}],
				newflag:false
			}
		},
		methods: {
			init(row,newflag=false) {
				this.newflag=newflag
				console.log('row',row);
				this.queryupdate = JSON.parse(JSON.stringify(row))
				this.listImg = row.imgUrl.map((val, index) => {
					return {
						url: val,
						fileName: JSON.parse(row.thumbnail)[index]
					}
				})
				console.log('this.listImg ', this.listImg);
				console.log('this.queryupdate', this.queryupdate);
				if (this.queryupdate.remarkList.length == 0) {
					this.queryupdate.remarkList = [{
						remark: ''
					}]
				}
				this.tidyshow = true
			},
			tidyclose() {
				this.tidyshow = false
			},
			tidyopen() {
				this.tidyshow = true
			},
			tidyconC() {
				let thumbnail = this.listImg.map(val => {
					return val.fileName
				})
				this.queryupdate.thumbnail = JSON.stringify(thumbnail)
				let list = this.queryupdate.remarkList.map(val => {
					return val.remark
				})
				this.queryupdate.remark = list.join(';')
				commodityMerchantSpecsUpdateBaseSpecs(this.queryupdate).then(res => {
					this.tidyshow = false
					uni.showToast({
						title: '修改成功',
						icon: "none"
					})
					this.$emit('successgetList')
				})
			},
			afterReadlistImg(event) {
				let data = {
					name: 'file',
					filePath: event.file[0].thumb
				}
				this['listImg'].push({
					status: "uploading",
					message: "上传中",
				})
				uploadImgA(data).then(res => {
					if (res.code == 200) {
						this['listImg'].splice(this['listImg'].length - 1, 1);
						this['listImg'].push({
							url: res.url,
							fileName: res.fileName
						})
					}
				})
			},
			addRemark() {
				this.queryupdate.remarkList.push({
					remark: ''
				})
			},
			deleteRemark(index) {
				// console.log(465456);
				this.queryupdate.remarkList.splice(index, 1)
			},
			deletePiclistImg(event) {
				this['listImg'].splice(event.index, 1);
			},
			tidyconCB(){
				uni.navigateBack({
				  delta: 1
				});
			},
			tidyconCA(){
				if(!this.queryupdate.specsName){
					uni.showToast({
						title: '规格名称不能为空',
						icon: "none"
					})
					return
				}
				if(this.queryupdate.specsType==2 && (!this.queryupdate.moreSpecs)){
					uni.showToast({
						title: '请选择规格',
						icon: "none"
					})
					return
				}
				let thumbnail = this.listImg.map(val => {
					return val.fileName
				})
				this.queryupdate.thumbnail = JSON.stringify(thumbnail)
				let list = this.queryupdate.remarkList.map(val => {
					return val.remark
				})
				this.queryupdate.remark = list.join(';')
				this.$emit('next',this.queryupdate)
			}
		}
	}
</script>

<style lang="scss" scoped>
	.tidybox {
		height: 90vh;
		width: 90vw;
		overflow-y: auto;
		padding: 40rpx 50rpx;

		.inp {
			margin-bottom: 30rpx;
		}

		.action-btn {
			display: flex;
			justify-content: space-evenly;
		}
	}
	::v-deep .u-radio,
	.u-checkbox {
		margin-right: 20rpx;
	}
</style>