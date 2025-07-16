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
                    <!-- 将 arrClick 方法绑定到 list-item 上 -->
                    <view class="list-item" @click="arrClick(index,item)">
                        <view class="">
                            {{'【'+item.foodName+'】' +item.merchantName }}
                        </view>
                        <view>
                            <u-icon :name="!item.arrFlag?'arrow-down':'arrow-up'" size="20" color="#fff"></u-icon>
                        </view>
                    </view>

                    <view class="list-itema" v-if="item.arrFlag">
                        <view class="itema-box">
                            <view class="itema-Img">
                                <image :src="item.listImg[0]" />
                            </view>
                            <view class="itema-butts">
                                <view class="">
                                    半成品名称:{{item.semiFinishedName}}
                                </view>
                                <view class="">
                                    一级类目:{{item.foodSuperiorCategoryName}}
                                </view>
                                <view class="">
                                    二级类目:{{item.foodSubordinateCategoryName}}
                                </view>
                                <view class="">
                                    分类来源:{{sourceList.filter(itema=>itema.dictValue==item.source)[0].dictLabel}}
                                </view>
                                <view class="bu-l" @click="specificationsClick(item)">
                                    查看规格
                                </view>
                            </view>

                        </view>
                        <view class="" style="margin-top: 20rpx;">
                            {{item.realyStatus | fliterrealyStatus}}
                            <text style="color:red;margin-left: 20rpx;">{{item.statusMessage}}</text>
                        </view>
                        <view class="item-butts">
                            <view class="bu-l" @click="editupdate(item)" v-if="item.readStatus == 1">
                                编辑
                            </view>
                            <view class="bu-l" @click="stateClick(item)">
                                状态切换
                            </view>
                            <view class="bu-l" @click="del(item)" v-if="item.readStatus == 1">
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
        arrClick(index, item) {
            console.log('item', item);
            this.$set(this.list[index], 'arrFlag', !this.list[index]['arrFlag']);
        },
        del(item) {
            let that = this;
            uni.showModal({
                content: '确认删除?',
                icon: 'none',
                success(res) {
                    if (res.confirm) {
                        let delapi = this.halfFlag ? deleteFoodSemiFinished : deleteFoodSemiFinishedUser;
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
        tidyopenA() {
        },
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
                                                    resa.data.forEach((itemc,
                                                                       indexc) => {
                                                        list3.push({
                                                            label: itemc
                                                                .label,
                                                            value: itemc
                                                                .value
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
                    // this.columns[0] = list0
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
            // uni.hideKeyboard();
            const {
                columnIndex,
                index,
                indexs,
                // 微信小程序无法将picker实例传出来，只能通过ref操作
                picker = this.$refs.uPicker
            } = e;
            if (this.changeFlag && columnIndex != 3) {
                // 模拟网络请求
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
                                            resa.data.forEach((itemc,
                                                               indexc) => {
                                                list3.push({
                                                    label: itemc
                                                        .label,
                                                    value: itemc
                                                        .value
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
    flex-flow: row wrap;
    justify-content: space-between;
}

.scrlistA {
    height: calc(100vh - 250rpx);

   .allbox {
        background-color: #e5e0dc;
        border-radius: 15rpx;
        box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.2);
        overflow: hidden;

       .list-item {
            width: 100%;
            min-height: 70rpx;
            // height: auto;
            background-color: #ff8428;
            // border-radius: 20rpx;
            box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.2);
            padding: 10rpx 0rpx;
            display: flex;
            justify-content: space-between;
            color: #fff;
            font-weight: 600;
            font-size: 30rpx;
            padding: 30rpx;
        }

       .list-itema {
            // display: flex;
            // justify-content: space-between;
            // align-items: center;
            width: 100%;
            min-height: 70rpx;
            height: auto;
            font-weight: 500;
            font-size: 26rpx;
            padding: 20rpx 34rpx;
            background-color: #ffffff;
            border: 0.39rem solid #d7d8da;

           .itema-box {
                display: flex;

               .itema-Img {
                    width: 200rpx;
                    height: 200rpx;

                    image {
                        width: 100%;
                        height: 100%;
                    }
                }

               .itema-butts {
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    margin-left: 30rpx;
                    position: relative;
                    width: 380rpx;

                   .bu-l {
                        position: absolute;
                        right: 0;
                        bottom: 0;
                        color: white;
                        font-size: 26rpx;
                        font-weight: 500;
                        padding: 15rpx 30rpx;
                        background-color: #ff8428;
                        border-radius: 30rpx;
                        margin-right: 20rpx;
                        text-align: center;
                    }
                }
            }

           .item-butts {
                display: flex;
                justify-content: space-between;
                margin-top: 20rpx;

               .bu-l {
                    color: white;
                    font-size: 26rpx;
                    font-size: 500;
                    padding: 15rpx 30rpx;
                    background-color: #ff8428;
                    border-radius: 30rpx;
                    margin-right: 20rpx;
                    text-align: center;
                    min-width: 170rpx;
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
    /* 减小字体大小 */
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
    /* 减小按钮高度 */
    display: flex;
    align-items: center;
    justify-content: center;

    /* 按钮背景渐变 */
    background-image: linear-gradient(to bottom, #ffffff, #fff8f0);

    /* 点击效果 */
    &:active {
        transform: translateY(2rpx);
        box-shadow: 0 3rpx 6rpx rgba(255, 132, 40, 0.2);
        background-color: #fff0e0;
        background-image: none;
    }
}
</style>