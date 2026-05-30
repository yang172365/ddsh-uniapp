<template>
    <view class="">
        <view class="top-bu">
            <u-button class="normal-btn" type="primary" text="商家筛选" style="width: 30%;margin-top: 30rpx;" @click="fulterClick(1)"
                      color='#ff8428'></u-button>
            <u-button class="normal-btn" type="primary" text="半成品筛选" style="width: 30%;margin-top: 30rpx;" @click="fulterClick(2)"
                      color='#ff7f00'></u-button>
            <u-button class="normal-btn" type="primary" text="商品状态筛选" style="width: 30%;margin-top: 30rpx;" @click="fulterClick(3)"
                      color='#ff7f00'></u-button>
        </view>
        <view style="padding: 20rpx 40rpx;">
            <scroll-view class="scrlistA" scroll-y="true" :show-scrollbar="false" scroll-with-animation
                         @scrolltolower="scrolltolowerRightA">
                <view class="allbox" v-for="(item,index) in list" :key="index" style="margin-bottom:30rpx ;">
                    <!-- 标题栏（移除图标） -->
                    <view class="list-item" @click="handleExpand(index, item)">
                        <view class="title-text">
                            {{'【'+item.foodName+'】' +item.merchantName }}
                        </view>
                        <view class="expand-btn" :class="{active: item.arrFlag}">
                            <text>{{ item.arrFlag? '收起' : '展开' }}</text>
                        </view>
                    </view>

                    <!-- 商品详情区域 -->
                    <view class="list-itema animated" v-if="item.arrFlag">
                        <!-- 商品信息卡片 -->
                        <view class="product-card">
                            <view class="card-header">
                                <view class="product-image">
                                    <image :src="item.listImg[0]" mode="aspectFill" />
                                </view>
                                <view class="product-info">
                                    <view class="info-row">
                                        <text class="info-label">半成品名称:</text>
                                        <text class="info-value">{{item.semiFinishedName}}</text>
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
                                    <view class="info-row">
                                        <u-button class="spec-button" type="primary" text="查看规格" @click="specificationsClick(item)" />
                                    </view>
                                </view>
                            </view>
                        </view>

                        <!-- 状态信息 -->
                        <view class="status-info" :class="{'white-bg': item.realyStatus === 4}">
                            <view class="status-tag" :class="getStatusClass(item.realyStatus)">
                                {{item.realyStatus | fliterrealyStatus}}
                            </view>
                            <text class="status-message">{{item.statusMessage}}</text>
                        </view>

                        <!-- 操作按钮 -->
                        <view class="action-buttons">
                            <u-button class="action-btn" type="primary" text="编辑" @click="editupdate(item)" v-if="item.readStatus == 1" />
                            <u-button class="action-btn" type="primary" text="状态切换" @click="stateClick(item)" />
                            <u-button class="action-btn" type="primary" text="删除" @click="del(item)" v-if="item.readStatus == 1" />
                        </view>
                    </view>

                </view>
                <view class="moret" v-if="mFlag">
                    暂无更多
                </view>
            </scroll-view>
        </view>
        <!-- 筛选弹窗 -->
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
                        <u-form-item label="半成品名称:" borderBottom>
                            <u--input v-model="query.foodName" placeholder="请输入半成品名称" border="none"></u--input>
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
                        <u-button type="primary" text="查 询" style="width: 30%;margin-top: 30rpx;"
                                  @click="findquery"></u-button>
                        <u-button type="primary" text="重 置" style="width: 30%;margin-top: 30rpx;"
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
    foodSemiFinishedList,
    getDicts,
    deleteFoodSemiFinished,
    foodSemiFinishedUserList,
    deleteFoodSemiFinishedUser
} from "@/api/system/bus";
import {
    allAreaList,
    getAllStreets,
    levelOneTreeData,
    levelTwoTreeData,
    flevelOneTreeData,
    flevelTwoTreeData
} from "@/api/system/userOrder";
import config from '@/config';
import updateDialog from './updateDialog.vue';
import stateDialog from './stateDialog.vue';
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
                foodMerchantId: ''
            },
            query: {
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
                saleElsewhere: ''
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
            shelveslist: [
                {
                    name: '',
                    label: '全部'
                },
                {
                    name: 1,
                    label: '上架'
                },
                {
                    name: 0,
                    label: '未上架'
                }
            ],
            circulationlist: [
                {
                    name: '',
                    label: '全部'
                },
                {
                    name: 2,
                    label: '可流转'
                },
                {
                    name: 1,
                    label: '不可流转'
                }
            ],
            saleElsewherelist: [
                {
                    name: '',
                    label: '全部'
                },
                {
                    name: 1,
                    label: '是'
                },
                {
                    name: 2,
                    label: '否'
                }
            ],
            halfFlag: true
        };
    },
    onLoad(op) {
        if (op.id == 1) {
            this.halfFlag = true;
        } else if (op.id == 4) {
            this.halfFlag = false;
        }
        uni.setNavigationBarTitle({
            title: op.id == 1 ? '平台半成品' : '商家半成品'
        });
        if (op && op.foodMerchantId) this.orderquery.foodMerchantId = op.foodMerchantId;
        this.fncfoodSemiFinishedList();
        this.fncgetDicts('source');
    },
    filters: {
        fliterrealyStatus(val) {
            let str = '';
            if (val == 1) {
                str = '出库';
            } else if (val == 2) {
                str = '下架';
            } else if (val == 3) {
                str = '上架';
            } else if (val == 4) {
                str = '流转';
            } else if (val == 5) {
                str = '外售';
            }
            return str;
        }
    },
    methods: {
        // 展开/收起处理方法
        handleExpand(index, item) {
            // 触发展开/收起状态切换
            this.$set(this.list[index], 'arrFlag',!item.arrFlag);
            
            // 额外逻辑
            if (this.list[index].arrFlag) {
                console.log(`展开第${index}项`, item);
            } else {
                console.log(`收起第${index}项`, item);
            }
        },
        
        // 获取状态标签样式类名
        getStatusClass(status) {
            switch(status) {
                case 1: return 'status-out'; // 出库
                case 2: return 'status-down'; // 下架
                case 3: return 'status-up'; // 上架
                case 5: return 'status-sale'; // 外售
                default: return 'status-flow'; // 流转
            }
        },
        fncgetDicts(type) {
            getDicts(type).then(res => {
                if (res.code == 200) {
                    this[type + 'List'] = res.data;
                }
            });
        },
        fncfoodSemiFinishedList() {
            if (!this.halfFlag && this.query.foodName) this.query.foodSemiFinishedName = this.query.foodName;
            let apiquery = {
                ...this.query,
                ...this.orderquery
            };
            let api = this.halfFlag ? foodSemiFinishedList : foodSemiFinishedUserList;
            api(apiquery).then(res => {
                if (res.code == 200) {
                    res.rows.forEach(item => {
                        // 初始化展开状态（默认收起）
                        if (item.arrFlag === undefined) {
                            item.arrFlag = false;
                        }
                        
                        if (item.thumbnail) {
                            item.listImg = JSON.parse(item.thumbnail).map(itema => {
                                return config.baseUrl + itema;
                            });
                        }
                        if (item.semiFinishedComboImg) {
                            item.groupImg = JSON.parse(item.semiFinishedComboImg).map(itema => {
                                return config.baseUrl + itema;
                            });
                        }
                        item.isShelves = item.shelves == 0 ? false : true;
                        item.isSaleElsewhere = item.saleElsewhere == 0 ? false : true;
                        item.isCirculation = item.circulation == 1 ? false : true;
                    });
                    this.list = this.list.concat(res.rows);
                    this.allTotal = res.total;
                }
            });
        },
        scrolltolowerRightA() {
            if (this.list.length < this.allTotal) {
                this.orderquery.pageNum++;
                this.fncfoodSemiFinishedList();
            } else {
                this.mFlag = true;
            }
        },
        del(item) {
            let that = this;
            uni.showModal({
                content: '确认删除?',
                icon: 'none',
                success(res) {
                    if (res.confirm) {
                        let delapi = that.halfFlag ? deleteFoodSemiFinished : deleteFoodSemiFinishedUser;
                        delapi(item.id).then(res => {
                            if (res.code == 200) {
                                that.list = [];
                                that.orderquery.pageNum = 1;
                                that.fncfoodSemiFinishedList();
                                uni.showToast({
                                    title: '删除成功',
                                    icon: "none"
                                });
                            }
                        });
                    }
                }
            });
        },
        editupdate(item) {
            this.$refs.updateD.init(item, this.halfFlag);
        },
        stateClick(item) {
            this.$refs.stateD.init(item, this.halfFlag);
        },
        successgetList() {
            this.list = [];
            this.orderquery.pageNum = 1;
            this.fncfoodSemiFinishedList();
        },
        specificationsClick(item) {
            this.$tab.navigateTo(
                '/pages/foundation/merchantproductsA/specificationList?commodityMerchantId=' + item
                .id + '&commodityType=2' + '&commodityName=' + item.semiFinishedName +
                '&merchantName=' + item.merchantName
            );
        },
        fulterClick(ddtype) {
            this.ddtype = ddtype;
            this.qnum = '';
            this.tidyshowA = true;
        },
        tidycloseA() {
            this.show = false;
            this.tidyshowA = false;
        },
        tidyopenA() {},
        sjClick() {
            uni.hideKeyboard();
            this.show = true;
            this.changeFlag = true;
            allAreaList().then(res => {
                if (res.code == 200) {
                    this.allList = res.data;
                    let list0 = [];
                    let list1 = [];
                    let list2 = [];
                    let list3 = [
                        {
                            label: '全部',
                            value: 0
                        }
                    ];
                    res.data.forEach((item, index) => {
                        list0.push({
                            label: item.label,
                            value: item.value
                        });
                        if (index == 0) {
                            item.children.forEach((itema, indexa) => {
                                list1.push({
                                    label: itema.label,
                                    value: itema.value
                                });
                                if (indexa == 0) {
                                    itema.children.forEach((itemb, indexb) => {
                                        list2.push({
                                            label: itemb.label,
                                            value: itemb.value
                                        });
                                        if (indexb == 0) {
                                            getAllStreets(itemb.value).then(resa => {
                                                if (resa.code == 200) {
                                                    resa.data.forEach((itemc, indexc) => {
                                                        list3.push({
                                                            label: itemc.label,
                                                            value: itemc.value
                                                        });
                                                    });
                                                }
                                            });
                                        }
                                    });
                                }
                            });
                        }

                    });
                    this.$refs.uPicker.setColumnValues(0, list0);
                    this.$refs.uPicker.setColumnValues(1, list1);
                    this.$refs.uPicker.setColumnValues(2, list2);
                    this.$refs.uPicker.setColumnValues(3, list3);
                }
            });
        },
        confirm(value) {
            if (this.changeFlag) {
                this.query.areaIdName = value.value.map(item => item.label).join('/');
                value.value.forEach(item => {
                    this.query.areaIdList.push(item.value);
                });
            } else {
                if (this.ntype == 1) {
                    this.query.sourceName = value.value[0].label;
                    this.query.source = value.value[0].value;
                } else if (this.ntype == 2) {
                    this.qnum = value.value[0].value;
                    this.query.foodSuperiorCategoryName = value.value[0].label;
                    this.query.foodSuperiorCategoryId = value.value[0].value;
                    this.query.foodSubordinateCategoryName = '';
                    this.query.foodSubordinateCategoryId = '';
                } else if (this.ntype == 3) {
                    this.query.foodSubordinateCategoryName = value.value[0].label;
                    this.query.foodSubordinateCategoryId = value.value[0].value;
                }
            }
            this.show = false;
        },
        changeHandler(e) {
            const {
                columnIndex,
                index,
                indexs,
                picker = this.$refs.uPicker
            } = e;
            if (this.changeFlag && columnIndex != 3) {
                uni.$u.sleep(500).then(() => {
                    let list1 = [];
                    let list2 = [];
                    let list3 = [
                        {
                            label: '全部',
                            value: 0
                        }
                    ];
                    this.allList[indexs[0]].children.forEach((itema, indexa) => {
                        list1.push({
                            label: itema.label,
                            value: itema.value
                        });
                        if (indexa == indexs[1]) {
                            itema.children.forEach((itemb, indexb) => {
                                list2.push({
                                    label: itemb.label,
                                    value: itemb.value
                                });
                                if (indexb == indexs[2]) {
                                    getAllStreets(itemb.value).then(resa => {
                                        if (resa.code == 200) {
                                            resa.data.forEach((itemc, indexc) => {
                                                list3.push({
                                                    label: itemc.label,
                                                    value: itemc.value
                                                });
                                            });
                                        }
                                    });
                                }
                            });
                        }
                    });
                    this.$refs.uPicker.setColumnValues(1, list1);
                    this.$refs.uPicker.setColumnValues(2, list2);
                    this.$refs.uPicker.setColumnValues(3, list3);
                    this.loading = false;
                });
            }
        },
        sjClickA(ntype) {
            uni.hideKeyboard();
            this.columns = [];
            this.ntype = ntype;
            this.show = true;
            this.changeFlag = false;
            if (ntype == 1) {
                let api = 'source';
                getDicts(api).then(res => {
                    if (res.code == 200) {
                        let list0 = [];
                        res.data.forEach(item => {
                            list0.push({
                                label: item.dictLabel,
                                value: item.dictValue
                            });
                        });
                        this.$refs.uPicker.setColumnValues(0, list0);
                    }
                });
            } else if (ntype == 2) {
                flevelOneTreeData().then(res => {
                    if (res.code == 200) {
                        let list0 = [];
                        res.data.forEach(item => {
                            list0.push({
                                label: item.label,
                                value: item.value
                            });
                        });
                        this.$refs.uPicker.setColumnValues(0, list0);
                    }
                });
            } else if (ntype == 3) {
                flevelTwoTreeData(this.qnum).then(res => {
                    if (res.code == 200) {
                        let list0 = [];
                        res.data.forEach(item => {
                            list0.push({
                                label: item.label,
                                value: item.value
                            });
                        });
                        this.$refs.uPicker.setColumnValues(0, list0);
                    }
                });
            }
        },
        findquery() {
            this.tidyshowA = false;
            this.list = [];
            this.orderquery.pageNum = 1;
            this.fncfoodSemiFinishedList();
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
                saleElsewhere: ''
            };
            this.qnum = '';
            this.tidyshowA = false;
            this.list = [];
            this.orderquery.pageNum = 1;
            this.fncfoodSemiFinishedList();
        }
    }
};
</script>

<style lang="scss" scoped>
.top-bu {
    padding: 0 30rpx;
    display: flex;
    justify-content: space-between;
}

.scrlistA {
    height: calc(100vh - 250rpx);

   .allbox {
        margin-bottom:30rpx ;

       .list-item {
            width: 100%;
            background-color: #ff8428;
            box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.2);
            color: #fff;
            font-weight: 600;
            font-size: 30rpx;
            padding: 30rpx;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-radius: 12rpx 12rpx 0 0;
            cursor: pointer;

           .title-text {
                flex: 1;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                padding-right: 20rpx;
            }

            // 移除图标相关样式，优化按钮样式
           .expand-btn {
                padding: 8rpx 20rpx;
                background-color: rgba(255,255,255,0.2);
                border-radius: 20rpx;
                transition: all 0.2s ease;

                &.active {
                    background-color: rgba(255,255,255,0.3);
                }
            }
        }

       .list-itema {
            animation: fadeIn 0.3s ease-in-out;
            padding: 20rpx;
            background-color: #ffffff;
            border: 1rpx solid #f5f5f5;
            border-top: none;
            border-radius: 0 0 12rpx 12rpx;
            box-shadow: 0 4rpx 10rpx rgba(0,0,0,0.05);

           .product-card {
                background-color: #fff;
                border-radius: 12rpx;
                box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
                margin-bottom: 20rpx;
                overflow: hidden;

               .card-header {
                    display: flex;
                    padding: 20rpx;
                }

               .product-image {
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

               .product-info {
                    flex: 1;
                    margin-left: 20rpx;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                }

               .info-row {
                    display: flex;
                    align-items: center;
                    margin-bottom: 12rpx;
                }

               .info-label {
                    width: 180rpx;
                    color: #666;
                    font-size: 26rpx;
                }

               .info-value {
                    flex: 1;
                    color: #333;
                    font-size: 26rpx;
                }

               .spec-button {
                    width: 160rpx;
                    height: 60rpx;
                    line-height: 60rpx;
                    text-align: center;
                    background-color: #ff8428;
                    color: white;
                    border-radius: 30rpx;
                    font-size: 26rpx;
                    margin-top: 10rpx;
                    transition: all 0.2s ease;
                    border: none;

                    &:hover {
                        background-color: #ff6a00;
                        transform: translateY(-2rpx);
                    }
                }
            }

           .status-info {
                display: flex;
                align-items: center;
                padding: 15rpx 20rpx;
                border-radius: 10rpx;
                margin-bottom: 20rpx;
                transition: background-color 0.3s ease;
            }

           .white-bg {
                background-color: #ffffff;
            }

           .status-tag {
                padding: 6rpx 20rpx;
                border-radius: 16rpx;
                font-size: 24rpx;
                margin-right: 20rpx;
                white-space: nowrap;
            }

           .status-up {
                background-color: #e8f5e9;
                color: #2e7d32;
            }

           .status-down {
                background-color: #ffebee;
                color: #c62828;
            }

           .status-out {
                background-color: #fff8e1;
                color: #ff6f00;
            }

           .status-sale {
                background-color: #f3e5f5;
                color: #7b1fa2;
            }

           .status-flow {
                background-color: #ffffff;
                color: #333;
                border: 1rpx solid #eee;
            }

           .status-message {
                color: #ff4d4f;
                font-size: 26rpx;
            }

           .action-buttons {
                display: flex;
                justify-content: space-between;
                padding: 10rpx 0;
            }

           .action-btn {
                flex: 1;
                margin: 0 10rpx;
                height: 70rpx;
                line-height: 70rpx;
                border-radius: 35rpx;
                font-size: 28rpx;
                transition: all 0.2s ease;
                background-color: #ff8428;
                color: white;
                border: none;

                &:hover {
                    background-color: #ff6a00;
                    transform: translateY(-2rpx);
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
</style>