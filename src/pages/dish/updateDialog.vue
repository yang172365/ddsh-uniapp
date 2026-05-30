<template>
	<u-popup :show="tidyshow" @close="tidyclose" @open="tidyopen" mode="center" :round="20">
		<view class="tidyboxC">
			<view class="inp">
				半成品名称
				<u--input style="margin-top: 10rpx;" v-model="queryupdate.semiFinishedName" placeholder="请输入半成品名称"
					border="surround"></u--input>
			</view>
			<!-- 			<view class="inp">
				一级类目
				<u--input style="margin-top: 10rpx;" v-model="queryupdate.foodSuperiorCategoryName" disabled
					placeholder="请选择一级类目" border="surround"></u--input>
			</view>
			<view class="inp">
				二级类目
				<u--input style="margin-top: 10rpx;" v-model="queryupdate.foodSubordinateCategoryName" disabled
					placeholder="请选择二级类目" border="surround"></u--input>
			</view> -->
			<view class="inp">
				半成品简介
				<u--textarea style="margin-top: 10rpx;" v-model="queryupdate.semiFinishedIntroduce"
					placeholder="请选择二级类目" border="surround"></u--textarea>
			</view>
			<view class="inp">
				材料清单
				<u--textarea style="margin-top: 10rpx;" v-model="queryupdate.material" placeholder="请输入材料清单"
					border="surround"></u--textarea>
			</view>
			<view class="inp">
				列表图
				<u-upload :fileList="listImg" @afterRead="afterReadlistImg" name="1" @delete="deletePiclistImg"
					:previewFullImage="true" multiple :maxCount="9"></u-upload>
			</view>
			<view class="inp">
				详情图
				<u-upload :fileList="groupImg" @afterRead="afterReadgroupImg" name="1" @delete="deletePicgroupImg"
					:previewFullImage="true" multiple :maxCount="9"></u-upload>
			</view>
			<view class="inp">
				半成品详情
				<sp-editor :toolbar-config="{
				          excludeKeys: ['direction', 'date', 'lineHeight', 'letterSpacing', 'listCheck'],
				          iconSize: '18px'
				        }" @init="initEditor" @input="inputOver"></sp-editor>
			</view>
			<view class="inp">
				排序
				<u--input style="margin-top: 10rpx;" v-model="queryupdate.sort" placeholder="请输入排序"
					border="surround"></u--input>
			</view>

			<view class="action-btn">
				<button @click="tidyshow=false" class="login-btn cu-btn block bg-blue lg round">取消</button>
				<button @click="tidyconC" class="login-btn cu-btn block bg-blue lg round">确定</button>
			</view>
		</view>
	</u-popup>
</template>

<script>
	import {
		uploadImgA,
	} from "@/api/system/userOrder.js"
	import {
		addFoodSemiFinished,
		addFoodSemiFinishedUser
	} from "@/api/system/bus"
	export default {
		data() {
			return {
				tidyshow: false,
				listImg: [],
				groupImg: [],
				queryupdate: {},
				editorIns: null,
			}
		},
		methods: {
			init(item) {
				console.log('row', item);
				this.queryupdate = {
					...this.queryupdate,
					merchantId: item.merchantId,
					merchantChildId: item.merchantChildId,
					foodMerchantId: item.id
				}
				this.tidyshow = true
			},
			tidyclose() {
				this.tidyshow = false
			},
			tidyopen() {
				this.tidyshow = true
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
					console.log('res', res);
					if (res.code == 200) {
						this['listImg'].splice(this['listImg'].length - 1, 1);
						this['listImg'].push({
							url: res.url,
							fileName: res.fileName
						})
					}
				})
			},
			deletePiclistImg(event) {
				this['listImg'].splice(event.index, 1);
			},
			afterReadgroupImg(event) {
				let data = {
					name: 'file',
					filePath: event.file[0].thumb
				}
				this['groupImg'].push({
					status: "uploading",
					message: "上传中",
				})
				uploadImgA(data).then(res => {
					console.log('res', res);
					if (res.code == 200) {
						this['groupImg'].splice(this['groupImg'].length - 1, 1);
						this['groupImg'].push({
							url: res.url,
							fileName: res.fileName
						})
					}
				})
			},
			deletePicgroupImg(event) {
				this['groupImg'].splice(event.index, 1);
			},
			initEditor(editor) {
				this.editorIns = editor // 保存编辑器实例
				this.preRender()
			},
			inputOver(e) {
				// 可以在此处获取到编辑器已编辑的内容
				this.queryupdate.semiFinishedDetails = e.html
			},
			preRender() {
				setTimeout(() => {
					// 异步获取后端数据后，初始化编辑器内容
					this.editorIns.setContents({
						html: this.queryupdate.semiFinishedDetails
					})
				}, 1000)
			},
			tidyconC() {
				let thumbnail = this.listImg.map(val => {
					return val.fileName
				})
				this.queryupdate.thumbnail = JSON.stringify(thumbnail)
				let semiFinishedComboImg = this.groupImg.map(val => {
					return val.fileName
				})
				this.queryupdate.semiFinishedComboImg = JSON.stringify(semiFinishedComboImg)
				let data = JSON.parse(JSON.stringify(this.queryupdate))
				let api = this.halfFlag ? addFoodSemiFinished : addFoodSemiFinishedUser
				api(data).then(res => {
					console.log('res',res);
					if (res.code == 200) {
						uni.showToast({
							title: '新增成功',
							icon: "none"
						})
						this.queryupdate = {}
						this.tidyshow = false
						this.$emit('successgetList')
					} else {
						uni.showToast({
							title: res.msg,
							icon: "none"
						})
					}
				}).catch(rev => {
					uni.showToast({
						title: rev,
						icon: "none"
					})
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.tidyboxC {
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
</style>