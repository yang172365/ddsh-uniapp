<template>
    <view class="">
        <view class="top-bu">
            <u-button class="normal-btn" type="primary" text="商家筛选" style="width: 30%;margin-top: 30rpx;" @click="fulterClick(1)"
                color='#ff7f00'></u-button>
            <u-button class="normal-btn" type="primary" text="菜品筛选" style="width: 30%;margin-top: 30rpx;" @click="fulterClick(2)"
                color='#ff7f00'></u-button>
        </view>
        <view style="padding: 20rpx 40rpx;">
            <scroll-view class="scrlistA" scroll-y="true" :show-scrollbar="false" scroll-with-animation
                @scrolltolower="scrolltolowerRightA">
                <view class="allbox" v-for="(item,index) in list" :key="index" style="margin-bottom:30rpx ;">
                    <!-- 标题栏（替换图标为展开/收起文字） -->
                    <view class="list-item" @click="arrClick(index,item)">
                        <view class="title-content">
                            {{'【'+item.foodName+'】' +item.merchantName }}
                        </view>
                        <view class="expand-control">
                            <text class="expand-text">{{ item.arrFlag ? '收起' : '展开' }}</text>
                        </view>
                    </view>

                    <!-- 展开详情区域 -->
                    <view class="list-itema" v-if="item.arrFlag">
                        <view class="itema-box">
                            <view class="itema-Img">
                                <image :src="item.listImg[0]" mode="aspectFill" />
                            </view>
                            <view class="itema-butts">
                                <!-- 信息列表 -->
                                <view class="info-row">
                                    <text class="info-label">站点名称:</text>
                                    <text class="info-value">{{item.siteName}}</text>
                                </view>
                                <view class="info-row">
                                    <text class="info-label">一级类目:</text>
                                    <text class="info-value">{{item.foodSuperiorCategoryName}}</text>
                                </view>
                                <view class="info-row">
                                    <text class="info-label">二级类目:</text>
                                    <text class="info-value">{{item.foodSubordinateCategoryName}}</text>
                                </view>
                                <view class="info-row">
                                    <text class="info-label">分类来源:</text>
                                    <text class="info-value">{{sourceList.filter(itema=>itema.dictValue==item.source)[0].dictLabel}}</text>
                                </view>
                                
                                <!-- 新增半成品按钮 -->
                                <view class="add-btn-container">
                                    <view class="bu-l" @click="addClick(item)"
                                        v-if="checkPermi([halfFlag?'bus:foodMerchant:add':'bus:merchantSemiFinishedUser:add']) && item.readStatus==1">
                                        新增半成品
                                    </view>
                                </view>
                            </view>
                        </view>
                        
                        <!-- 操作按钮区 -->
                        <view class="item-butts">
                            <view class="bu-l" @click="halflist(item)">
                                半成品列表
                            </view>
                            <view class="bu-l" @click="stateClick(item)"
                                v-if="checkPermi([halfFlag?'bus:foodMerchant:editInStorage':'bus:merchantSemiFinishedUser:editInStorage'])">
                                状态切换
                            </view>
                            <view class="bu-l" @click="del(item)"
                                v-if="checkPermi([halfFlag?'bus:foodMerchant:remove':'bus:merchantSemiFinishedUser:remove']) && item.readStatus==1">
                                删除
                            </view>
                        </view>
                    </view>

                </view>
                <view class="moret" v-if="mFlag">
                    暂无更多
                </view>
            </scroll-view>
        </view>
        <u-popup :show="tidyshowA" @close="tidycloseA" @open="tidyopenA" mode="center" :round="20">
            <view class="tidyboxA">
                <h3>{{ddtype==1?'商家筛选':ddtype==2?'半成品筛选':'状态筛选'}}</h3>
                <u--form labelPosition="left" :model="query" ref="uForm">
                    <view class="" v-if="ddtype==1">
                        <u-form-item label="商家归属:" borderBottom @click="sjClick">
                            <u--input v-model="query.areaIdName" disabled disabledColor="#ffffff" placeholder="请选择商家归属"
                                border="none"></u--input>
                            <u-icon slot="right" name="arrow-right"></u-icon>
                        </u-form-item>
                        <u-form-item label="商户名称:" borderBottom>
                            <u--input v-model="query.merchantName" placeholder="请输入商户名称" border="none"></u--input>
                        </u-form-item>
                    </view>
                    <view class="" v-if="ddtype==2">
                        <u-form-item label="分类来源:" borderBottom @click="sjClickA(1)">
                            <u--input v-model="query.sourceName" disabled disabledColor="#ffffff" placeholder="请选择分类来源"
                                border="none"></u--input>
                            <u-icon slot="right" name="arrow-right"></u-icon>
                        </u-form-item>
                        <u-form-item label="一级分类:" borderBottom @click="sjClickA(2)">
                            <u--input v-model="query.foodSuperiorCategoryName" disabled disabledColor="#ffffff"
                                placeholder="请选择一级分类" border="none"></u--input>
                            <u-icon slot="right" name="arrow-right"></u-icon>
                        </u-form-item>
                        <u-form-item label="二级分类:" borderBottom @click="sjClickA(3)">
                            <u--input v-model="query.foodSubordinateCategoryName" disabled disabledColor="#ffffff"
                                placeholder="请选择二级分类" border="none"></u--input>
                            <u-icon slot="right" name="arrow-right"></u-icon>
                        </u-form-item>
                        <u-form-item label="菜品名称:" borderBottom>
                            <u--input v-model="query.foodName" placeholder="请输入菜品名称" border="none"></u--input>
                        </u-form-item>
                    </view>
                    <view class="" v-if="ddtype==3">
                        <view class="inp">
                            是否上架:
                            <u-radio-group v-model="query.shelves" placement="row" style="margin-top: 10rpx;">
                                <u-radio :customStyle="{marginBottom: '8px'}" activeColor="#e52309"
                                    v-for="(item, index) in shelveslist" :key="index" :label="item.label"
                                    :name="item.name">
                                </u-radio>
                            </u-radio-group>
                        </view>
                        <view class="inp">
                            是否流转:
                            <u-radio-group v-model="query.circulation" placement="row" style="margin-top: 10rpx;">
                                <u-radio :customStyle="{marginBottom: '8px'}" activeColor="#e52309"
                                    v-for="(item, index) in circulationlist" :key="index" :label="item.label"
                                    :name="item.name">
                                </u-radio>
                            </u-radio-group>
                        </view>
                        <view class="inp">
                            是否外售:
                            <u-radio-group v-model="query.saleElsewhere" placement="row" style="margin-top: 10rpx;">
                                <u-radio :customStyle="{marginBottom: '8px'}" activeColor="#e52309"
                                    v-for="(item, index) in saleElsewherelist" :key="index" :label="item.label"
                                    :name="item.name">
                                </u-radio>
                            </u-radio-group>
                        </view>
                    </view>
                    <view class="" style="display: flex;">
                        <u-button class="query-btn" type="primary" text="查 询" style="width: 30%;margin-top: 30rpx;"
                            @click="findquery"></u-button>
                        <u-button class="reset-btn" type="primary" text="重 置" style="width: 30%;margin-top: 30rpx;"
                            @click="reset"></u-button>
                    </view>
                </u--form>
            </view>
        </u-popup>
        <u-picker :show="show" ref="uPicker" keyName="label" :defaultIndex="[0]" :loading="loading" :columns="columns"
            @confirm="confirm" @change="changeHandler" @cancel="show=false"></u-picker>
        <updateDialog ref="updateD" @successgetList="successgetList"></updateDialog>
        <stateDialog ref="stateD" @successgetList="successgetList"></stateDialog>
    </view>
</template>

<script>
    import {
        semiFinishedList,
        getDicts,
        removeSemiFinished,
        foodMerchantUserList,
        removeFoodMerchantUser
    } from "@/api/system/bus"
    import {
        allAreaList,
        getAllStreets,
        levelOneTreeData,
        levelTwoTreeData,
        flevelOneTreeData,
        flevelTwoTreeData
    } from "@/api/system/userOrder"
    import config from '@/config'
    import updateDialog from './updateDialog.vue'
    import stateDialog from './stateDialog.vue'
    export default {
        components: {
            updateDialog,
            stateDialog
        },
        data() {
            return {
                orderquery: {
                    pageNum: 1,
                    pageSize: 15,
                },
                query: {
                    areaIdName: '',
                    areaIdList: [],
                    merchantName: '',
                    sourceName: '',
                    source: '',
                    foodSuperiorCategoryName: '',
                    foodSuperiorCategoryId: '',
                    foodSubordinateCategoryName: '',
                    foodSubordinateCategoryId: '',
                    foodName: '',
                },
                list: [],
                allTotal: 0,
                mFlag: false,
                sourceList: [],
                ddtype: 1,
                tidyshowA: false,
                show: false,
                changeFlag: false,
                loading: false,
                allList: [],
                columns: [],
                halfFlag: true,
                shelveslist: [
                    { name: '', label: '全部' },
                    { name: 1, label: '上架' },
                    { name: 0, label: '未上架' }
                ],
                circulationlist: [
                    { name: '', label: '全部' },
                    { name: 2, label: '可流转' },
                    { name: 1, label: '不可流转' }
                ],
                saleElsewherelist: [
                    { name: '', label: '全部' },
                    { name: 1, label: '是' },
                    { name: 2, label: '否' }
                ]
            }
        },
        onLoad(op) {
            if (op.id == 2) {
                this.halfFlag = true
            } else if (op.id == 5) {
                this.halfFlag = false
            }
            uni.setNavigationBarTitle({
                title: op.id == 2 ? '平台商家菜品' : '商家菜品'
            });
            this.fncfoodSemiFinishedList()
            this.fncgetDicts('source')
        },
        methods: {
            fncgetDicts(type) {
                getDicts(type).then(res => {
                    if (res.code == 200) {
                        this[type + 'List'] = res.data
                    }
                })
            },
            fncfoodSemiFinishedList() {
                let apiquery = {
                    ...this.query,
                    ...this.orderquery
                };
                let api = this.halfFlag ? semiFinishedList : foodMerchantUserList
                api(apiquery).then(res => {
                    if (res.code == 200) {
                        res.rows.forEach(item => {
                            if (item.thumbnail) {
                                item.listImg = JSON.parse(item.thumbnail).map(itema => {
                                    return config.baseUrl + itema
                                })
                            }
                            if (item.semiFinishedComboImg) {
                                item.groupImg = JSON.parse(item.semiFinishedComboImg).map(itema => {
                                    return config.baseUrl + itema
                                })
                            }
                            item.isInStorage = item.inStorage == 0 ? false : true
                            if (item.arrFlag === undefined) item.arrFlag = false
                        })
                        this.list = this.list.concat(res.rows)
                        this.allTotal = res.total
                    }
                })
            },
            scrolltolowerRightA() {
                if (this.list.length < this.allTotal) {
                    this.orderquery.pageNum++;
                    this.fncfoodSemiFinishedList();
                } else {
                    this.mFlag = true;
                }
            },
            arrClick(index, item) {
                this.$set(this.list[index], 'arrFlag', !this.list[index]['arrFlag'])
            },
            del(item) {
                let that = this
                uni.showModal({
                    content: '确认删除?',
                    icon: 'none',
                    success(res) {
                        if (res.confirm) {
                            let delapi = that.halfFlag ? removeSemiFinished : removeFoodMerchantUser
                            delapi(item.id).then(res => {
                                if (res.code == 200) {
                                    that.list = []
                                    that.orderquery.pageNum = 1
                                    that.fncfoodSemiFinishedList()
                                    uni.showToast({
                                        title: '删除成功',
                                        icon: "none"
                                    })
                                }
                            })
                        }
                    },
                })
            },
            halflist(item) {
                let iid = this.halfFlag ? 1 : 4
                this.$tab.navigateTo(
                    '/pages/semiproducts/index?foodMerchantId=' + item.id + '&id=' + iid
                );
            },
            stateClick(item) {
                this.$refs.stateD.init(item)
            },
            successgetList() {
                this.list = []
                this.orderquery.pageNum = 1
                this.fncfoodSemiFinishedList()
            },
            addClick(item) {
                this.$refs.updateD.init(item, this.halfFlag)
            },
            fulterClick(ddtype) {
                this.ddtype = ddtype
                this.qnum = ''
                this.tidyshowA = true
            },
            tidycloseA() {
                this.show = false
                this.tidyshowA = false
            },
            tidyopenA() {},
            sjClick() {
                uni.hideKeyboard();
                this.show = true
                this.changeFlag = true
                allAreaList().then(res => {
                    if (res.code == 200) {
                        this.allList = res.data
                        let list0 = []
                        let list1 = []
                        let list2 = []
                        let list3 = [{
                            label: '全部',
                            value: 0
                        }]
                        res.data.forEach((item, index) => {
                            list0.push({
                                label: item.label,
                                value: item.value,
                            })
                            if (index == 0) {
                                item.children.forEach((itema, indexa) => {
                                    list1.push({
                                        label: itema.label,
                                        value: itema.value,
                                    })
                                    if (indexa == 0) {
                                        itema.children.forEach((itemb, indexb) => {
                                            list2.push({
                                                label: itemb.label,
                                                value: itemb.value,
                                            })
                                            if (indexb == 0) {
                                                getAllStreets(itemb.value).then(resa => {
                                                    if (resa.code == 200) {
                                                        resa.data.forEach((itemc, indexc) => {
                                                            list3.push({
                                                                label: itemc.label,
                                                                value: itemc.value,
                                                            })
                                                        })
                                                    }
                                                })
                                            }
                                        })
                                    }
                                })
                            }
                        })
                        this.$refs.uPicker.setColumnValues(0, list0)
                        this.$refs.uPicker.setColumnValues(1, list1)
                        this.$refs.uPicker.setColumnValues(2, list2)
                        this.$refs.uPicker.setColumnValues(3, list3)
                    }
                })
            },
            confirm(value) {
                if (this.changeFlag) {
                    this.query.areaIdName = value.value.map(item => item.label).join('/');
                    value.value.forEach(item => {
                        this.query.areaIdList.push(item.value)
                    })
                } else {
                    if (this.ntype == 1) {
                        this.query.sourceName = value.value[0].label
                        this.query.source = value.value[0].value
                    } else if (this.ntype == 2) {
                        this.qnum = value.value[0].value
                        this.query.foodSuperiorCategoryName = value.value[0].label
                        this.query.foodSuperiorCategoryId = value.value[0].value
                        this.query.foodSubordinateCategoryName = ''
                        this.query.foodSubordinateCategoryId = ''
                    } else if (this.ntype == 3) {
                        this.query.foodSubordinateCategoryName = value.value[0].label
                        this.query.foodSubordinateCategoryId = value.value[0].value
                    }
                }
                this.show = false
            },
            changeHandler(e) {
                const {
                    columnIndex,
                    index,
                    indexs,
                    picker = this.$refs.uPicker
                } = e
                if (this.changeFlag && columnIndex != 3) {
                    uni.$u.sleep(500).then(() => {
                        let list1 = []
                        let list2 = []
                        let list3 = [{
                            label: '全部',
                            value: 0
                        }]
                        this.allList[indexs[0]].children.forEach((itema, indexa) => {
                            list1.push({
                                label: itema.label,
                                value: itema.value,
                            })
                            if (indexa == indexs[1]) {
                                itema.children.forEach((itemb, indexb) => {
                                    list2.push({
                                        label: itemb.label,
                                        value: itemb.value,
                                    })
                                    if (indexb == indexs[2]) {
                                        getAllStreets(itemb.value).then(resa => {
                                            if (resa.code == 200) {
                                                resa.data.forEach((itemc, indexc) => {
                                                    list3.push({
                                                        label: itemc.label,
                                                        value: itemc.value,
                                                    })
                                                })
                                            }
                                        })
                                    }
                                })
                            }
                        })
                        this.$refs.uPicker.setColumnValues(1, list1)
                        this.$refs.uPicker.setColumnValues(2, list2)
                        this.$refs.uPicker.setColumnValues(3, list3)
                        this.loading = false
                    })
                }
            },
            sjClickA(ntype) {
                uni.hideKeyboard();
                this.columns = []
                this.ntype = ntype
                this.show = true
                this.changeFlag = false
                if (ntype == 1) {
                    let api = 'source'
                    getDicts(api).then(res => {
                        if (res.code == 200) {
                            let list0 = []
                            res.data.forEach(item => {
                                list0.push({
                                    label: item.dictLabel,
                                    value: item.dictValue,
                                })
                            })
                            this.$refs.uPicker.setColumnValues(0, list0)
                        }
                    })
                } else if (ntype == 2) {
                    flevelOneTreeData().then(res => {
                        if (res.code == 200) {
                            let list0 = []
                            res.data.forEach(item => {
                                list0.push({
                                    label: item.label,
                                    value: item.value,
                                })
                            })
                            this.$refs.uPicker.setColumnValues(0, list0)
                        }
                    })
                } else if (ntype == 3) {
                    flevelTwoTreeData(this.qnum).then(res => {
                        if (res.code == 200) {
                            let list0 = []
                            res.data.forEach(item => {
                                list0.push({
                                    label: item.label,
                                    value: item.value,
                                })
                            })
                            this.$refs.uPicker.setColumnValues(0, list0)
                        }
                    })
                }
            },
            findquery() {
                this.tidyshowA = false
                this.list = []
                this.orderquery.pageNum = 1
                this.fncfoodSemiFinishedList()
            },
            reset() {
                this.query = {
                    areaIdName: '',
                    areaIdList: [],
                    sourceName: '',
                    source: '',
                    foodSuperiorCategoryName: '',
                    foodSuperiorCategoryId: '',
                    foodSubordinateCategoryName: '',
                    foodSubordinateCategoryId: '',
                    foodName: '',
                    shelves: '',
                    circulation: '',
                    saleElsewhere: '',
                }
                this.qnum = ''
                this.tidyshowA = false
                this.list = []
                this.orderquery.pageNum = 1
                this.fncfoodSemiFinishedList()
            }
        }
    }
</script>

<style lang="scss" scoped>
    .top-bu {
        padding: 0 30rpx;
        display: flex;
        flex-flow: row wrap;
        justify-content: space-between;
    }

    .scrlistA {
        height: calc(100vh - 250rpx);

        .allbox {
            background-color: #f8f8f8;
            border-radius: 15rpx;
            box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
            overflow: hidden;
            margin-bottom: 20rpx;

            .list-item {
                width: 100%;
                min-height: 70rpx;
                background-color: #ff8428;
                box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.1);
                display: flex;
                justify-content: space-between;
                align-items: center;
                color: #fff;
                font-weight: 600;
                font-size: 30rpx;
                padding: 30rpx;
                cursor: pointer;

                .title-content {
                    flex: 1;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    padding-right: 20rpx;
                }

                .expand-control {
                    padding: 8rpx 20rpx;
                    background-color: rgba(255, 255, 255, 0.2);
                    border-radius: 20rpx;
                    transition: all 0.2s ease;
                    
                    &:active {
                        background-color: rgba(255, 255, 255, 0.3);
                    }
                }
            }

            .list-itema {
                width: 100%;
                min-height: 70rpx;
                height: auto;
                font-weight: 500;
                font-size: 26rpx;
                padding: 20rpx 34rpx;
                background-color: #ffffff;
                animation: fadeIn 0.3s ease-in-out;

                .itema-box {
                    display: flex;
                    padding: 10rpx 0;

                    .itema-Img {
                        width: 220rpx;
                        height: 220rpx;
                        border-radius: 10rpx;
                        overflow: hidden;
                        box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);

                        image {
                            width: 100%;
                            height: 100%;
                            object-fit: cover;
                        }
                    }

                    .itema-butts {
                        display: flex;
                        flex-direction: column;
                        margin-left: 30rpx;
                        flex: 1;

                        .info-row {
                            display: flex;
                            margin-bottom: 16rpx;
                            line-height: 1.5;
                            align-items: center;
                        }

                        .info-label {
                            width: 160rpx;
                            color: #666;
                            font-size: 26rpx;
                        }

                        .info-value {
                            flex: 1;
                            color: #333;
                            font-size: 26rpx;
                            word-break: break-word;
                        }

                        .add-btn-container {
                            margin-top: 15rpx;
                        }

                        .bu-l {
                            color: white;
                            font-size: 26rpx;
                            font-weight: 500;
                            padding: 15rpx 30rpx;
                            background-color: #ff8428;
                            border-radius: 30rpx;
                            text-align: center;
                            border: none;
                            transition: all 0.2s ease;
                            cursor: pointer;
                            display: inline-block;

                            &:hover {
                                background-color: #ff6a00;
                                transform: translateY(-2rpx);
                            }
                        }
                    }
                }

                .item-butts {
                    display: flex;
                    justify-content: space-between;
                    margin-top: 20rpx;
                    padding-top: 20rpx;
                    border-top: 1rpx solid #f5f5f5;

                    .bu-l {
                        color: white;
                        font-size: 26rpx;
                        font-weight: 500;
                        padding: 15rpx 30rpx;
                        background-color: #ff8428;
                        border-radius: 30rpx;
                        margin-right: 20rpx;
                        text-align: center;
                        min-width: 170rpx;
                        border: none;
                        transition: all 0.2s ease;
                        cursor: pointer;

                        &:hover {
                            background-color: #ff6a00;
                            transform: translateY(-2rpx);
                        }

                        &:last-child {
                            margin-right: 0;
                        }
                    }
                }
            }
        }

        .moret {
            text-align: center;
            color: #ccc;
            padding-bottom: 20rpx;
            padding-top: 20rpx;
            font-size: 24rpx;
        }
    }

    .tidyboxA {
        height: auto;
        width: 70vw;
        overflow-y: auto;
        padding: 40rpx 50rpx;
    }

    ::v-deep .u-form-item__body__left {
        width: auto !important;
    }

    ::v-deep .u-radio,
    .u-checkbox {
        margin-right: 20rpx;
    }

    ::v-deep .normal-btn .u-button__text {
        color: #ff8428;
        font-weight: 500;
        font-size: 24rpx;
        line-height: 1.3;
        padding: 0 10rpx;
    }
    
    ::v-deep .normal-btn.u-button {
        background-color: #ffffff;
        border: 1rpx solid #ff8428;
        border-radius: 12rpx;
        box-shadow: 0 6rpx 12rpx rgba(255, 132, 40, 0.15);
        transition: all 0.2s ease;
        height: 80rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        background-image: linear-gradient(to bottom, #ffffff, #fff8f0);
    
        &:active {
            transform: translateY(2rpx);
            box-shadow: 0 3rpx 6rpx rgba(255, 132, 40, 0.2);
            background-color: #fff0e0;
            background-image: none;
        }
    }

    ::v-deep .query-btn.u-button {
        background-color: #ff8428;
        color: white;
        border: none;
    }

    ::v-deep .reset-btn.u-button {
        background-color: #f5f5f5;
        color: #666;
        border: none;
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(-10rpx);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
</style>