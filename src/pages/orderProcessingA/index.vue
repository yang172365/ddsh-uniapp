<template>
    <view class="container">
        <view class="top-bu">
            <!-- 			<u-button class="normal-btn" type="warning" text="商家筛选" style="width: 45%;margin-top: 30rpx;"
				@click="but(1)" v-if="checkPermi(['shddfhxxck'])"></u-button> -->
            <u-button class="normal-btn" type="primary" text="商家筛选" style="width: 30%;margin-top: 30rpx;"
                      @click="fulterClick(1)" color='#ff7f00'></u-button>
            <u-button class="normal-btn" type="primary" text="商品筛选" style="width: 30%;margin-top: 30rpx;"
                      @click="fulterClick(2)" v-if="type==6 || type==3|| type==4" color='#ff7f00'></u-button>
            <u-button class="normal-btn" type="primary" text="半成品筛选" style="width: 30%;margin-top: 30rpx;"
                      @click="fulterClick(3)" v-if="type==6 || type==3|| type==4" color='#ff7f00'></u-button>
            <u-button class="normal-btn" type="primary" :text="calendarTitle"
                      style="min-width: 30%;width: auto;margin-top: 30rpx;" @click="fulterClick(4)" v-if="type<=5"
                      color='#ff7f00'></u-button>
            <orderfilteringbut @findsu="findsu" style="width: 30%;margin-top: 30rpx;" />
            <view style="display: flex;margin-top: 30rpx;" v-if="type==2||type==4">
                <h3 :class="{ 'active-text':!isSelf }" style="margin-right: 20rpx;">全部
                    <span v-if="!isSelf" class="underline-animation"></span>
                </h3>
                <u-switch v-model="isSelf" asyncChange activeColor="#e52309" size="22"
                          @change="isSelfChange"></u-switch>
                <h3 :class="{ 'active-text': isSelf }" style="margin-left: 20rpx;">个人
                    <span v-if="isSelf" class="underline-animation"></span>
                </h3>
            </view>
        </view>
        <scroll-view class="listscroll" scroll-y="true" :show-scrollbar="false" scroll-with-animation
                     @scrolltolower="scrolltolower">
            <view style="padding: 20rpx 40rpx;">
                <view class="allbox" v-for="(item,index) in list" :key="index" style="margin-bottom:30rpx ;">
                    <view class="list-item">
                        <view class="itedisbox" @click="arrClick(index,item)">
                            <view class="itedisshu">
                                <!-- 商户名称 -->
                            </view>
                            <view class="itediselse">
                                <view class="itedis">
                                    <view class="specsMerchantName">
                                        {{item.specsMerchantName}}
                                    </view>
                                    <view>
                                        {{!item.arrFlag?'展开':'收起'}}
                                    </view>
                                </view>
                            </view>
                        </view>
                    </view>
                    <view class="" v-for="(itema,indexa) in item.goodsList"
                          style="padding: 0 10rpx;background-color:#F59A23;"
                          v-if="item.arrFlag && (type==6 || type==3 || type==4) " :key="indexa">
                        <view class="list-itema" @click="arrClickA(index,indexa,itema)">
                            <view class="" v-if="itema.commodityType==1">
                                {{itema.commodityName}}
                            </view>
                            <view class="" v-else style="display: flex;justify-content:space-between;width: 90%;">
                                <view class="" style="display: flex;align-items: baseline;">
                                    <h3 style="margin-left: 30rpx;margin:20rpx 0;">{{itema.foodName}}
                                    </h3>
                                    <text style="font-size: 22rpx;color: #f9f9f9;margin-left: 10rpx;">菜品</text>
                                </view>
                                <view class="" style="display: flex;align-items: baseline;">
                                    <h3 style="margin-left: 30rpx;margin:20rpx 0;">{{itema.commodityName}}
                                    </h3>
                                    <text style="font-size: 22rpx;color: #f9f9f9;margin-left: 10rpx;">半成品</text>
                                </view>
                            </view>
                            <view>
                                {{!itema.arrFlag?'展开':'收起'}}
                                <!-- <u-icon :name="!itema.arrFlag?'arrow-down':'arrow-up'" size="20" color="#fff"></u-icon> -->
                            </view>
                        </view>
                        <view style="background-color: #ccc;">
                            <scroll-view class="scrlist" scroll-y="true" :show-scrollbar="false" scroll-with-animation
                                         @scrolltolower="scrolltolowerRightA(index,indexa)" v-if="itema.arrFlag">
                                <view class="listB" v-for="(itemb,indexb) in itema.detailList" :key="indexb"
                                      @click.stop="listbClick(itemb)" style="padding: 10rpx 20rpx;">
                                    <view class="commoditybox">
                                        <view class="" v-if="checkPermi(['shddcllhcz','shddcllhfhcz','shddcllhzfcz'])">
                                            <u-checkbox-group v-model="itemb.checkboxValue" placement="column"
                                                              @change="checkboxChange">
                                                <u-checkbox activeColor="#e52309" :disabled="type==4"
                                                            :customStyle="{marginBottom: '8px'}">
                                                </u-checkbox>
                                            </u-checkbox-group>
                                        </view>
                                        <view class="itemb-img">
                                            <image :src="itemb.listImg[0]" mode=""></image>
                                        </view>
                                        <view class="itemb-info">
                                            <view class="linetop">
                                                <view class="info-top">
                                                    <view class="topsecond">
                                                        会员价: {{itemb.vipPrice}} 元 /{{itemb.specsNum}}{{itemb.unitName}}
                                                    </view>
                                                </view>
                                                <view class="info-top" v-if="itemb.bargainVipPrice">
                                                    <view class="topsecond" style="color: #000;">
                                                        特价会员价: {{itemb.bargainVipPrice}} 元
                                                        /{{itemb.specsNum}}{{itemb.unitName}}
                                                    </view>
                                                </view>
                                            </view>
                                        </view>
                                    </view>
                                    <view class=""
                                          style="margin-left: 80rpx;font-size: 30rpx;font-weight:bold;color: #000;font-weight: 500;display: flex;justify-content: space-between;">
                                        <view class="">
                                            {{itemb.specsName}}
                                        </view>
                                    </view>
                                    <view class="commodityboxA">
                                        <view class="dottedline">
                                        </view>
                                        <view class="infoboxa">
                                            <view class="info-t">
                                                <view class="">
                                                    订单号
                                                </view>
                                                <view class="">
                                                    {{itemb.childOrderCode}}
                                                </view>
                                            </view>
                                            <view class="info-t">
                                                <view class="">
                                                    口袋号
                                                </view>
                                                <view class="">
                                                    {{itemb.childPocketNumber}}
                                                </view>
                                            </view>
                                            <view class="info-t">
                                                <view class="">
                                                    数量
                                                </view>
                                                <view class="">
                                                    {{itemb.quantity}}
                                                </view>
                                            </view>
                                            <view class="info-t" v-if="itemb.bargainCanBuyQuantity">
                                                <view class="">
                                                    特价数量
                                                </view>
                                                <view class="">
                                                    {{itemb.bargainCanBuyQuantity}}
                                                </view>
                                            </view>
                                            <view class="info-top" v-if="itemb.specsRemarkList.length"
                                                  v-for="(remk,index) in itemb.specsRemarkList">
                                                <view class="topsecond">
                                                    备注{{itemb.specsRemarkList.length>1?index+1:''}}:{{remk}}
                                                </view>
                                            </view>
                                            <view class="info-t">
                                                <view class="">
                                                    理货时间
                                                </view>
                                                <view class="">
                                                    {{itemb.computeTime}}
                                                </view>
                                            </view>
                                            <view class="info-t" v-if="itemb.tidyUpStatus==2">
                                                <view class="">
                                                    实际理货时间
                                                </view>
                                                <view class="">
                                                    {{itemb.realComputeTime}}
                                                </view>
                                            </view>
                                            <view class="info-t" v-if="itemb.tidyUpStatus==2">
                                                <view class="">
                                                    实际理货人
                                                </view>
                                                <view class="">
                                                    {{itemb.realComputeOpt}}
                                                </view>
                                            </view>
                                            <view class="info-t" v-if="itemb.cancelOrderTime">
                                                <view class="">
                                                    作废人
                                                </view>
                                                <view class="">
                                                    {{itemb.cancelByName}}
                                                </view>
                                            </view>
                                            <view class="info-t" v-if="itemb.cancelOrderTime">
                                                <view class="">
                                                    作废时间
                                                </view>
                                                <view class="">
                                                    {{itemb.cancelOrderTime}}
                                                </view>
                                            </view>
                                            <view class="info-t" v-if="itemb.optPosition">
                                                <view class="">
                                                    位置
                                                </view>
                                                <view class="">
                                                    {{itemb.optPosition}}
                                                </view>
                                            </view>
                                        </view>
                                        <view class="bu-list">
                                            <view class="bu-l" @click.stop="cargoClick(itemb,1)"
                                                  v-if="checkPermi(['shddcllhcz']) && itemb.tidyUpStatus==1 && !itemb.cancelOrderTime">
                                                理 货
                                            </view>
                                            <view class="bu-l"
                                                  @click.stop="!itemb.cancelOrderTime && cargoClick(itemb,2)"
                                                  v-if="checkPermi(['shddcllhzfcz'])">
                                                {{itemb.cancelOrderTime?'已作废': '作 废'}}
                                            </view>
                                        </view>
                                    </view>

                                </view>
                                <view class="moret" v-if="itema.mFlag" style="color: #f9f9f9;">
                                    暂无更多
                                </view>
                            </scroll-view>
                        </view>
                    </view>
                    <scroll-view class="scrlist" scroll-y="true" :show-scrollbar="false" scroll-with-animation
                                 @scrolltolower="scrolltolowerRight(index)"
                                 v-if="item.arrFlag && (type==7 || type==5 ||type==1 || type==2)">
                        <view class="lista-arrived" v-for="(itema,indexa) in item.goodsList" :key="indexa"
                              @click="todetail(itema)">
                            <view class="cardtop"></view>
                            <view class="reachboxinsidea">
                                <view class="infoboxa">
                                    <view class="info-t" style="color: #000;font-size: 32rpx;font-weight: 600;">
                                        <view class="">
                                            {{itema.merchantOrderState|fliterOrderState}}
                                        </view>
                                        <view class="">
                                        </view>
                                    </view>
                                    <view class="info-t">
                                        <view class="">
                                            订单号
                                        </view>
                                        <view class="">
                                            {{itema.childOrderCode}}
                                        </view>
                                    </view>
                                    <view class="info-t">
                                        <view class="">
                                            口袋号
                                        </view>
                                        <view class="">
                                            {{itema.childPocketNumber}}
                                        </view>
                                    </view>
                                    <view class="info-t">
                                        <view class="">
                                            发货时间
                                        </view>
                                        <view class="">
                                            {{itema.deliveryTime}}
                                        </view>
                                    </view>
                                    <view class="info-t" v-if="itema.realDeliveryTime">
                                        <view class="">
                                            实际发货时间
                                        </view>
                                        <view class="">
                                            {{itema.realDeliveryTime}}
                                        </view>
                                    </view>
                                    <view class="info-t" v-if="itema.deliveryOpt">
                                        <view class="">
                                            实际发货人
                                        </view>
                                        <view class="">
                                            {{itema.deliveryOpt}}
                                        </view>
                                    </view>
                                    <view class="info-t" v-if="itema.cancelOrderTime">
                                        <view class="">
                                            作废时间
                                        </view>
                                        <view class="">
                                            {{itema.cancelOrderTime}}
                                        </view>
                                    </view>
                                    <view class="info-t" v-if="itema.optPosition">
                                        <view class="">
                                            位置
                                        </view>
                                        <view class="">
                                            {{itema.optPosition}}
                                        </view>
                                    </view>

                                </view>
                                <view class="bu-list"
                                      v-if="checkPermi(type==5? ['shddqhlhcz','shddqhzfcz','shddqhfhcz','shddqhdycz']:['shddfhfhcz','shddfhlhcz','shddfhzfcz','shddfhdycz'])">
                                    <!-- <view class="bu-list"> -->
                                    <u-checkbox-group v-model="itema.checkboxValue" placement="column"
                                                      @change="checkboxChange"
                                                      v-if="checkPermi(type==5? ['shddqhlhcz','shddqhzfcz','shddqhfhcz']:['shddfhfhcz','shddfhlhcz','shddfhzfcz'])">
                                        <u-checkbox activeColor="#e52309" :disabled="type==2"
                                                    :customStyle="{marginBottom: '8px'}">
                                        </u-checkbox>
                                    </u-checkbox-group>
                                    <view class="" style="display: flex;">
                                        <view class="bu-l"
                                              v-if="checkPermi(type==5?['shddqhfhcz']:['shddfhfhcz']) && !itema.realDeliveryTime && !itema.cancelOrderTime"
                                              @click.stop="cargoClick(itema,3)">
                                            发 货
                                        </view>
                                        <view class="bu-l" style="margin-left: 20rpx;" @click.stop="printClick(itema)"
                                              v-if="checkPermi(type==5?['shddqhdycz']:['shddfhdycz'])">
                                            打 印
                                        </view>
                                    </view>
                                </view>
                            </view>
                        </view>
                        <view class="moret" v-if="item.mFlag">
                            暂无更多
                        </view>
                    </scroll-view>
                </view>
                <view class="moret" v-if="mFlag">
                    暂无更多
                </view>
            </view>
        </scroll-view>
        <view class="listButton"
              v-if="batchList.length && checkPermi(['shddcllhfhcz','shddcllhcz','shddcllhzfcz','shddfhlhcz','shddfhfhcz','shddfhzfcz','shddqhfhcz','shddqhlhcz','shddqhzfcz'])">
            <view class="bu-l" @click="cargoClick(null,3,true)"
                  v-if="checkPermi(type==5? ['shddqhfhcz']:type==3 || type==4 || type==6 ? ['shddcllhfhcz']:['shddfhfhcz'])">
                批量发货
            </view>
            <view class="bu-l" @click="cargoClick(null,1,true)"
                  v-if="checkPermi(type==5? ['shddqhlhcz']:type==3 || type==4 || type==6 ? ['shddcllhcz']:['shddfhlhcz'])">
                批量理货
            </view>
            <view class="bu-l" @click="cargoClick(null,2,true)"
                  v-if="checkPermi(type==5? ['shddqhzfcz']:type==3 || type==4 || type==6 ? ['shddcllhzfcz']:['shddfhzfcz'])">
                批量作废
            </view>
        </view>
        <u-popup :show="tidyshow" @close="tidyclose" @open="tidyopen" mode="center" :round="20">
            <view class="tidybox" @click="tidyclose">
                <view class="cardbox">
                    <view class="cardtop"></view>
                    <view class="commoditybox">
                        <view class="itemb-img">
                            <image :src="spaceinfo.listImg" mode=""></image>
                        </view>
                        <view class="itemb-info">
                            <view class="linetop">
                                <view class="info-top">
                                    <view class="topfirst">
                                        {{spaceinfo.commodityName}}
                                    </view>
                                </view>
                                <view class="info-top">
                                    <view class="topsecond">
                                        会员价: {{spaceinfo.vipPrice}} 元 /{{spaceinfo.specsNum}}{{spaceinfo.unitName}}
                                    </view>
                                </view>
                                <view class="info-top" v-if="spaceinfo.bargainVipPrice">
                                    <view class="topsecond" style="color: #000;">
                                        特价会员价: {{spaceinfo.bargainVipPrice}} 元
                                        /{{spaceinfo.specsNum}}{{spaceinfo.unitName}}
                                    </view>
                                </view>
                            </view>
                        </view>
                    </view>
                    <view class=""
                          style="font-size: 30rpx;font-weight:bold;color: #000;font-weight: 500;display: flex;justify-content: space-between;align-items: center;;padding: 0 25rpx;">
                        <view class="">
                            {{spaceinfo.specsName}}
                        </view>
                    </view>
                    <view class="dottedline"></view>
                    <view class="commodityboxA" v-for="(item,index) in this.spaceinfo.list" :key="index">
                        <view class="infoboxa">
                            <view class="info-t">
                                <view class="">
                                    订单号
                                </view>
                                <view class="">
                                    {{item.childOrderCode}}
                                </view>
                            </view>
                            <view class="info-t">
                                <view class="">
                                    口袋号
                                </view>
                                <view class="">
                                    {{item.childPocketNumber}}
                                </view>
                            </view>
                            <view class="info-t">
                                <view class="">
                                    数量
                                </view>
                                <view class="">
                                    {{item.quantity}}
                                </view>
                            </view>
                            <view class="info-t" v-if="item.bargainCanBuyQuantity">
                                <view class="">
                                    特价数量
                                </view>
                                <view class="">
                                    {{item.bargainCanBuyQuantity}}
                                </view>
                            </view>
                            <view class="info-t">
                                <view class="">
                                    理货时间
                                </view>
                                <view class="">
                                    {{item.computeTime}}
                                </view>
                            </view>
                            <view class="info-t" v-if="item.tidyUpStatus==2">
                                <view class="">
                                    实际理货时间
                                </view>
                                <view class="">
                                    {{item.realComputeTime}}
                                </view>
                            </view>
                            <view class="info-t" v-if="item.tidyUpStatus==2">
                                <view class="">
                                    实际理货人
                                </view>
                                <view class="">
                                    {{item.realComputeOpt}}
                                </view>
                            </view>
                            <view class="info-t" v-if="item.cancelOrderTime">
                                <view class="">
                                    作废人
                                </view>
                                <view class="">
                                    {{item.cancelByName}}
                                </view>
                            </view>
                            <view class="info-t" v-if="item.cancelOrderTime">
                                <view class="">
                                    作废时间
                                </view>
                                <view class="">
                                    {{item.cancelOrderTime}}
                                </view>
                            </view>
                            <view class="info-t" v-if="item.optPosition">
                                <view class="">
                                    位置
                                </view>
                                <view class="">
                                    {{item.optPosition}}
                                </view>
                            </view>
                            <view class="info-t" v-if="item.specsRemarkList.length"
                                  v-for="(remk,index) in item.specsRemarkList">
                                备注{{item.specsRemarkList.length>1?index+1:''}}:{{remk}}
                            </view>
                        </view>
                        <view class="bu-list" v-if="checkPermi(['shddcllhcz','shddcllhzfcz'])">
                            <view class="bu-l" @click.stop="cargoClick(item,1)"
                                  v-if="checkPermi(['shddcllhcz']) && item.tidyUpStatus==1 && !item.cancelOrderTime">
                                理 货
                            </view>
                            <view class="bu-l" @click.stop="!item.cancelOrderTime && cargoClick(item,2)"
                                  v-if="checkPermi(['shddcllhzfcz'])">
                                {{item.cancelOrderTime?'已作废': '作 废'}}
                            </view>
                        </view>
                    </view>
                </view>
            </view>
        </u-popup>
        <u-popup :show="tidyshowA" @close="tidycloseA" @open="tidyopenA" mode="center" :round="20">
            <view class="tidyboxA">
                <h3>{{ddtype==1?'商家筛选':ddtype==2?'商品筛选':'半成品筛选'}}</h3>
                <u--form labelPosition="left" :model="query" ref="uForm">
                    <view class="" v-if="ddtype==1">
                        <u-form-item label="商家归属:" borderBottom @click="sjClick">
                            <u--input v-model="query.areaIdName" disabled disabledColor="#ffffff"
                                      placeholder="请选择商家归属"
                                      border="none"></u--input>
                            <u-icon slot="right" name="arrow-right"></u-icon>
                        </u-form-item>
                        <u-form-item label="商家名称:" borderBottom>
                            <u--input v-model="query.merchantName" placeholder="请输入商家名称" border="none"></u--input>
                        </u-form-item>
                    </view>
                    <view class="" v-if="ddtype==2">
                        <u-form-item label="商品类型:" borderBottom @click="sjClickA(1)">
                            <u--input v-model="query.commodityCategoryName" disabled disabledColor="#ffffff"
                                      placeholder="请选择商品类型" border="none"></u--input>
                            <u-icon slot="right" name="arrow-right"></u-icon>
                        </u-form-item>
                        <u-form-item label="一级分类:" borderBottom @click="sjClickA(2)">
                            <u--input v-model="query.commoditySuperiorCategoryName" disabled disabledColor="#ffffff"
                                      placeholder="请选择一级分类" border="none"></u--input>
                            <u-icon slot="right" name="arrow-right"></u-icon>
                        </u-form-item>
                        <u-form-item label="二级分类:" borderBottom @click="sjClickA(3)">
                            <u--input v-model="query.commoditySubordinateCategoryName" disabled disabledColor="#ffffff"
                                      placeholder="请选择二级分类" border="none"></u--input>
                            <u-icon slot="right" name="arrow-right"></u-icon>
                        </u-form-item>
                        <u-form-item label="商品名称:" borderBottom>
                            <u--input v-model="query.commodityName" placeholder="请输入商品名称" border="none"></u--input>
                        </u-form-item>
                    </view>
                    <view class="" v-if="ddtype==3">
                        <u-form-item label="一级分类:" borderBottom @click="sjClickA(4)">
                            <u--input v-model="query.commoditySuperiorCategoryNameA" disabled disabledColor="#ffffff"
                                      placeholder="请选择一级分类" border="none"></u--input>
                            <u-icon slot="right" name="arrow-right"></u-icon>
                        </u-form-item>
                        <u-form-item label="二级分类:" borderBottom @click="sjClickA(5)">
                            <u--input v-model="query.commoditySubordinateCategoryNameA" disabled disabledColor="#ffffff"
                                      placeholder="请选择二级分类" border="none"></u--input>
                            <u-icon slot="right" name="arrow-right"></u-icon>
                        </u-form-item>
                        <u-form-item label="菜品名称:" borderBottom>
                            <u--input v-model="query.foodName" placeholder="请输入菜品名称" border="none"></u--input>
                        </u-form-item>
                        <u-form-item label="半成品名称:" borderBottom>
                            <u--input v-model="query.commodityNameA" placeholder="请输入半成品名称" border="none"></u--input>
                        </u-form-item>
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
        <u-popup :show="tidyshowB" @close="tidycloseB" @open="tidyopenB" mode="center" :round="20">
            <view class="tidyboxB">
                <h4 style="margin-bottom: 10rpx;">
                    {{ apitype==1? '理货：商品规格位置输入(可以为空)':apitype==2?'作废:作废原因(可以为空)':'发货:发货位置输入(可以为空)'}}
                </h4>
                <u--textarea style="margin-bottom: 30rpx;" v-model="optPosition"
                             :placeholder="apitype==1?'请输入放置位置':apitype==2?'请输入作废理由':'请输入放置位置'"></u--textarea>
                <view class="subtitle" @click="subClick">
                    提交
                </view>
            </view>
        </u-popup>
        <u-picker :show="show" ref="uPicker" keyName="label" :defaultIndex="[0]" :loading="loading" :columns="columns"
                  @confirm="confirm" @change="changeHandler" @cancel="show=false"></u-picker>
        <u-calendar :show="calendarshow" mode="range" :allowSameDay="true" :closeOnClickOverlay="true"
                    :maxDate="maxDate" :minDate="minDate" @confirm="calendarconfirm" @close="calendarclose"></u-calendar>
    </view>
</template>

<script>
    const d = new Date()
    const year = d.getFullYear()
    let month = d.getMonth() + 1
    month = month < 10 ? `0${month}` : month
    const date = d.getDate()
    import {
        allAreaList,
        getAllStreets,
        levelOneTreeData,
        levelTwoTreeData,
        flevelOneTreeData,
        flevelTwoTreeData,
        apShoppingChildOrderList,
        DetailOneList,
        DetailTwoList,
        commodityList,
        commoditySpecsList,
        compute,
        delivery,
        cance,
        printChildOrder
    } from "@/api/system/userOrder"
    import {
        getDicts,
    } from "@/api/system/bus"
    import config from '@/config'
    import orderfilteringbut from "./orderfiltering.vue"
    export default {
        components: {
            orderfilteringbut
        },
        data() {
            return {
                list: [],
                checkboxValue: [],
                tidyshow: false,
                tidyshowA: false,
                tidyshowB: false,
                type: '',
                query: {
                    merchantName: '',
                    areaIdList: [],
                    areaIdName: '',
                    commodityCategoryName: '',
                    commodityCategoryType: '',
                    commoditySuperiorCategoryName: '',
                    commoditySuperiorCategoryId: '',
                    commoditySubordinateCategoryName: '',
                    commoditySubordinateCategoryId: '',
                    commoditySuperiorCategoryNameA: '',
                    commoditySuperiorCategoryIdA: '',
                    commoditySubordinateCategoryNameA: '',
                    commoditySubordinateCategoryIdA: '',
                    commodityName: '',
                    commodityNameA: '',
                    commodityType: '',
                    foodName: '',
                    startComputeTime: '',
                    endComputeTime: '',
                },
                show: false,
                columns: [],
                loading: false,
                allList: [],
                ddtype: 1,
                changeFlag: false,
                qnum: '',
                orderquery: {
                    pageNum: 1,
                    pageSize: 10,
                    orderType: '',
                },
                orderqueryA: {
                    pageNum: 1,
                    pageSize: 10,
                    orderType: '',
                    specsMerchantId: ''
                },
                orderqueryB: {
                    pageNum: 1,
                    pageSize: 10,
                    orderType: '',
                    specsMerchantId: '',
                    commodityId: ''
                },
                orderqueryC: {
                    pageNum: 1,
                    pageSize: 10,
                    orderType: '',
                    specsMerchantId: '',
                    commodityId: ''
                },
                spaceinfo: {
                    specsName: '',
                    unitName: '',
                    bargainVipPrice: '',
                    list: []
                },
                ntype: '',
                calendarTitle: '日期范围',
                calendarshow: false,
                itemQuery: {},
                optPosition: '',
                apitype: '',
                specsIdList: [],
                apFlag: false,
                batchList: [],
                uButtonCount: 0,
                product: {},
                semiproduct: {},
                allTotal: 0,
                mFlag: false,
                minDate: `${year}-${month * 1 - 1}-${1}`,
                maxDate: `${year}-${month * 1 + 2}-${1}`,
                isSelf: false,
            }
        },
        onLoad(op) {
            console.log(op);
            const type = op.type;
            this.type = op.type;
            let title = '';
            switch (type) {
                case '1':
                    title = '订单信息(待处理)';
                    break;
                case '2':
                    title = '历史订单信息';
                    break;
                case '3':
                    title = '理货信息(待理货)';
                    break;
                case '4':
                    title = '历史理货信息';
                    break;
                case '5':
                    title = '待取货订单信息';
                    break;
                case '6':
                    title = '订单处理(理货当日)';
                    break;
                case '7':
                    title = '订单处理(发货当日)';
                    break;
                default:
                    title = '默认标题';
                    break;
            }
            if (type == 6) {
                this.orderquery.orderType = 1
                this.orderqueryA.orderType = 1
                this.orderqueryB.orderType = 1
                this.orderqueryC.orderType = 1
            } else if (type == 7) {
                this.orderquery.orderType = 2
                this.orderqueryA.orderType = 2
            } else if (type == 5) {
                this.orderquery.orderType = 3
                this.orderqueryA.orderType = 3
            } else if (type == 3) {
                this.orderquery.orderType = 4
                this.orderqueryA.orderType = 4
                this.orderqueryB.orderType = 4
                this.orderqueryC.orderType = 4
            } else if (type == 1) {
                this.orderquery.orderType = 5
                this.orderqueryA.orderType = 5
            } else if (type == 4) {
                this.orderquery.orderType = 6
                this.orderqueryA.orderType = 6
                this.orderqueryB.orderType = 6
                this.orderqueryC.orderType = 6
            } else if (type == 2) {
                this.orderquery.orderType = 7
                this.orderqueryA.orderType = 7
            }
            uni.setNavigationBarTitle({
                title
            });
            this.$nextTick(() => {
                // #ifdef H5
                const topBuElement = document.querySelector('.top-bu');
                const uButtons = topBuElement.querySelectorAll('uni-button');
                this.uButtonCount = uButtons.length;
                // #endif
                // #ifdef APP
                if (type == 3 || type == 4) {
                    this.uButtonCount = 4
                } else {
                    this.uButtonCount = 1
                }
                // #endif
            })
            this.fncapShoppingChildOrderList()
        },
        filters: {
            fliterOrderState(val) {
                let str = ''
                if (val == 1) {
                    str = '待支付'
                } else if (val == 2) {
                    str = '待处理'
                } else if (val == 3) {
                    str = '待发货'
                } else if (val == 4) {
                    str = '待取货'
                } else if (val == 5) {
                    str = '配送中'
                } else if (val == 6) {
                    str = '已入库'
                } else if (val == 7) {
                    str = '待自提'
                } else if (val == 8) {
                    str = '待到家'
                } else if (val == 9) {
                    str = '已完成'
                } else if (val == 10) {
                    str = '已作废'
                } else if (val == 30) {
                    str = '已到货'
                } else if (val == 98) {
                    str = '已关闭'
                } else if (val == 99) {
                    str = '支付失败'
                }
                return str
            }
        },
        methods: {
            fncapShoppingChildOrderList() {
                this.orderquery.pageNum = 1
                let apiquery = {
                    ...this.query,
                    ...this.orderquery
                };
                apShoppingChildOrderList(apiquery).then(res => {
                    if (res.code == 200) {
                        this.list = res.rows
                        this.allTotal = res.total
                    }
                })
            },
            but(num) {
                this.$tab.navigateTo(
                    '/pages/orderProcessingA/index?type=' + num
                );
            },
            arrClick(index, item) {
                if (!this.list[index]['arrFlag']) {
                    this.orderqueryA.pageNum = 1
                    this.orderqueryA.specsMerchantId = item.specsMerchantId
                    let api = this.type == 6 || this.type == 3 || this.type == 4 ? DetailOneList : DetailTwoList;
                    this.orderqueryA.pageNum = 1
                    let apiquery = {
                        ...this.query,
                        ...this.orderqueryA
                    };
                    api(apiquery).then(res => {
                        if (res.code == 200) {
                            if (this.type == 7 || this.type == 5 || this.type == 1 || this.type == 2) {
                                if (res.rows?.length && this.batchList?.length) {
                                    console.log('this.batchList', this.batchList);
                                    this.batchList.forEach(itemB => {
                                        res.rows.forEach(item => {
                                            if (itemB.childOrderId === item.childOrderId) {
                                                item.checkboxValue = ['']
                                            }
                                        })
                                    });
                                }
                            }
                            this.$set(this.list[index], 'goodsList', res.rows)
                            this.$set(this.list[index], 'allTotal', res.total)
                        }
                    })
                }
                this.$set(this.list[index], 'arrFlag', !this.list[index]['arrFlag'])

            },
            arrClickA(index, indexA, item) {
                if (!this.list[index]['goodsList'][indexA]['arrFlag']) {
                    this.orderqueryB.pageNum = 1
                    this.orderqueryB.specsMerchantId = item.specsMerchantId
                    this.orderqueryB.commodityId = item.commodityId
                    this.orderqueryB.specsId = ''
                    let apiquery = {
                        ...this.query,
                        ...this.orderqueryB
                    };
                    commodityList(apiquery).then(res => {
                        if (res.code == 200) {
                            if (res.rows?.length) {
                                res.rows.forEach(item => {
                                    if (item.commodityComboImg) {
                                        item.listImg = JSON.parse(item.commodityComboImg).map(itema => {
                                            return config.baseUrl + itema
                                        })
                                    }
                                })
                            }
                            if (res.rows?.length && this.batchList?.length) {
                                console.log('this.batchList', this.batchList);
                                this.batchList.forEach(itemB => {
                                    res.rows.forEach(item => {
                                        if (itemB.childOrderGoodsId === item.childOrderGoodsId) {
                                            item.checkboxValue = ['']
                                        }
                                    })
                                });
                            }
                            this.$set(this.list[index]['goodsList'][indexA], 'detailList', res.rows)
                            this.$set(this.list[index]['goodsList'][indexA], 'allTotal', res.total)
                        }
                    })
                }
                this.$set(this.list[index]['goodsList'][indexA], 'arrFlag', !this.list[index]['goodsList'][
                    indexA
                ][
                    'arrFlag'
                ])
            },
            checkboxChange(e) {
                this.$nextTick(() => {
                    this.batchList = []
                    let type = this.type
                    console.log('type', type);
                    if (type == 7 || type == 5 || type == 1 || type == 2) {
                        this.list.forEach(item => {
                            item.goodsList && item.goodsList.forEach(itema => {
                                if (itema.checkboxValue?.length) {
                                    this.batchList.push({
                                        childOrderId: itema.childOrderId,
                                        childOrderGoodsId: itema
                                            .childOrderGoodsId,
                                        specsId: itema.specsId,
                                        childOrderId: itema.childOrderId,
                                    })
                                }
                            })
                        })
                    } else {
                        this.list.forEach(item => {
                            item.goodsList && item.goodsList.forEach(itema => {
                                itema.detailList && itema.detailList.forEach(itemb => {
                                    console.log('itemb', itemb);
                                    if (itemb.checkboxValue?.length) {
                                        this.batchList.push({
                                            childOrderId: itemb.childOrderId,
                                            childOrderGoodsId: itemb
                                                .childOrderGoodsId,
                                            specsId: itemb.specsId,
                                            childOrderId: itemb.childOrderId,
                                        })
                                    }
                                })

                            })
                        })
                    }
                    console.log('this.batchList', this.batchList);
                })
            },
            listbClick(item) {
                this.orderqueryB.specsMerchantId = item.specsMerchantId
                this.orderqueryB.commodityId = item.commodityId
                this.orderqueryB.specsId = item.specsId
                this.spaceinfo.listImg = item.listImg[0]
                this.spaceinfo.commodityName = item.commodityName
                this.spaceinfo.specsName = item.specsName
                this.spaceinfo.specsNum = item.specsNum
                this.spaceinfo.unitName = item.unitName
                this.spaceinfo.quantity = item.quantity
                this.spaceinfo.unitName = item.unitName
                this.spaceinfo.bargainVipPrice = item.bargainVipPrice
                this.spaceinfo.bargainCanBuyQuantity = item.bargainCanBuyQuantity
                this.spaceinfo.readyRealPrice = item.readyRealPrice
                this.spaceinfo.realBargainPrice = item.realBargainPrice
                this.spaceinfo.specsRealMoney = item.specsRealMoney
                this.spaceinfo.useCouponMoney = item.useCouponMoney
                this.spaceinfo.vipPrice = item.vipPrice
                let apiquery = {
                    ...this.query,
                    ...this.orderqueryB
                };
                commoditySpecsList(apiquery).then(res => {
                    if (res.code == 200) {
                        if (res.rows?.length) {
                            res.rows.forEach(item => {
                                if (item.commodityComboImg) {
                                    item.listImg = JSON.parse(item.commodityComboImg).map(itema => {
                                        return config.baseUrl + itema
                                    })
                                }
                            })
                        }
                        this.spaceinfo.list = res.rows
                        this.tidyshow = true
                    }
                })

            },
            isSelfChange(e) {
                let that = this
                uni.showModal({
                    content: e ? '确认搜索个人' : '确认搜索全部',
                    icon: 'none',
                    success(res) {
                        if (res.confirm) {
                            that.isSelf = e
                            that.orderquery.isSelf = that.isSelf ? 1 : ''
                            that.orderqueryA.isSelf = that.isSelf ? 1 : ''
                            that.orderqueryB.isSelf = that.isSelf ? 1 : ''
                            that.orderqueryC.isSelf = that.isSelf ? 1 : ''
                            that.list = []
                            that.orderquery.pageNum = 1
                            that.orderqueryA.pageNum = 1
                            that.orderqueryB.pageNum = 1
                            that.orderqueryC.pageNum = 1
                            that.fncapShoppingChildOrderList()
                        }
                    },
                })
            },
            tidyclose() {
                this.tidyshow = false
            },
            tidycloseA() {
                this.show = false
                this.tidyshowA = false
            },
            tidycloseB() {
                this.tidyshowB = false
            },
            tidyopen() {},
            tidyopenA() {},
            tidyopenB() {},
            todetail(item) {
                this.$tab.navigateTo(
                    '/pages/orderProcessingA/detail?childOrderId=' + item.childOrderId + '&orderType=' + this
                    .orderqueryA.orderType + '&indextype=' + this.type
                );
            },
            fulterClick(ddtype) {
                this.ddtype = ddtype
                if (ddtype == 4) {
                    this.calendarshow = true
                    return false
                }
                this.qnum = ''
                this.tidyshowA = true

            },
            confirm(value) {
                console.log(value);
                console.log(this.ntype);
                console.log(this.changeFlag);
                if (this.changeFlag) {
                    this.query.areaIdName = value.value.map(item => item.label).join('/');
                    value.value.forEach(item => {
                        this.query.areaIdList.push(item.value)
                    })
                } else {
                    if (this.ntype == 1) {
                        this.query.commodityCategoryName = value.value[0].label
                        this.query.commodityCategoryType = value.value[0].value
                    } else if (this.ntype == 2) {
                        this.qnum = value.value[0].value
                        this.query.commoditySuperiorCategoryName = value.value[0].label
                        this.query.commoditySuperiorCategoryId = value.value[0].value
                        this.query.commoditySubordinateCategoryName = ''
                        this.query.commoditySubordinateCategoryId = ''
                    } else if (this.ntype == 3) {
                        this.query.commoditySubordinateCategoryName = value.value[0].label
                        this.query.commoditySubordinateCategoryId = value.value[0].value
                    } else if (this.ntype == 4) {
                        this.qnum = value.value[0].value
                        this.query.commoditySuperiorCategoryNameA = value.value[0].label
                        this.query.commoditySuperiorCategoryIdA = value.value[0].value
                        this.query.commoditySubordinateCategoryNameA = ''
                        this.query.commoditySubordinateCategoryIdA = ''
                    } else if (this.ntype == 5) {
                        this.query.commoditySubordinateCategoryNameA = value.value[0].label
                        this.query.commoditySubordinateCategoryIdA = value.value[0].value
                    }
                }
                console.log(this.query);
                this.show = false

            },
            changeHandler(e) {
                // uni.hideKeyboard();
                const {
                    columnIndex,
                    index,
                    indexs,
                    // 微信小程序无法将picker实例传出来，只能通过ref操作
                    picker = this.$refs.uPicker
                } = e
                if (this.changeFlag && columnIndex != 3) {
                    // 模拟网络请求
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
                                                resa.data.forEach((itemc,
                                                                 indexc) => {
                                                    list3.push({
                                                        label: itemc
                                                            .streetName,
                                                        value: itemc
                                                            .streetId
                                                    })
                                                })
                                            }
                                            picker.setColumnValues(3, list3)
                                        })
                                    }
                                })
                            }
                        })
                        picker.setColumnValues(1, list1)
                        picker.setColumnValues(2, list2)
                    })
                }
            },
            sjClick() {
                this.changeFlag = true
                this.ntype = 0
                allAreaList().then(res => {
                    if (res.code == 200) {
                        this.allList = res.data
                        let list1 = []
                        res.data.forEach((item, index) => {
                            list1.push({
                                label: item.label,
                                value: item.value,
                            })
                        })
                        this.columns = [
                            list1,
                            [],
                            [],
                            []
                        ]
                        this.show = true
                    }
                })
            },
            sjClickA(num) {
                this.changeFlag = false
                this.ntype = num
                if (num == 1) {
                    levelOneTreeData().then(res => {
                        if (res.code == 200) {
                            this.columns = [
                                res.data
                            ]
                            this.show = true
                        }
                    })
                } else if (num == 2) {
                    levelTwoTreeData(this.qnum).then(res => {
                        if (res.code == 200) {
                            this.columns = [
                                res.data
                            ]
                            this.show = true
                        }
                    })
                } else if (num == 3) {
                    flevelTwoTreeData(this.qnum).then(res => {
                        if (res.code == 200) {
                            this.columns = [
                                res.data
                            ]
                            this.show = true
                        }
                    })
                } else if (num == 4) {
                    flevelOneTreeData().then(res => {
                        if (res.code == 200) {
                            this.columns = [
                                res.data
                            ]
                            this.show = true
                        }
                    })
                } else if (num == 5) {
                    flevelTwoTreeData(this.qnum).then(res => {
                        if (res.code == 200) {
                            this.columns = [
                                res.data
                            ]
                            this.show = true
                        }
                    })
                }
            },
            findquery() {
                this.orderquery.pageNum = 1
                this.fncapShoppingChildOrderList()
                this.tidyshowA = false
            },
            reset() {
                this.query = {
                    merchantName: '',
                    areaIdList: [],
                    areaIdName: '',
                    commodityCategoryName: '',
                    commodityCategoryType: '',
                    commoditySuperiorCategoryName: '',
                    commoditySuperiorCategoryId: '',
                    commoditySubordinateCategoryName: '',
                    commoditySubordinateCategoryId: '',
                    commoditySuperiorCategoryNameA: '',
                    commoditySuperiorCategoryIdA: '',
                    commoditySubordinateCategoryNameA: '',
                    commoditySubordinateCategoryIdA: '',
                    commodityName: '',
                    commodityNameA: '',
                    commodityType: '',
                    foodName: '',
                    startComputeTime: '',
                    endComputeTime: '',
                }
                this.orderquery.pageNum = 1
                this.fncapShoppingChildOrderList()
                this.tidyshowA = false
            },
            calendarconfirm(e) {
                this.calendarTitle = `${e[0]} - ${e[1]}`
                this.query.startComputeTime = e[0]
                this.query.endComputeTime = e[1]
                this.calendarshow = false
                this.orderquery.pageNum = 1
                this.fncapShoppingChildOrderList()
            },
            calendarclose() {
                this.calendarshow = false
            },
            cargoClick(item, type, isBatch = false) {
                this.apitype = type
                this.optPosition = ''
                if (isBatch) {
                    if (this.batchList.length === 0) {
                        uni.showToast({
                            title: '请选择要操作的订单',
                            icon: 'none'
                        })
                        return
                    }
                    this.tidyshowB = true
                } else {
                    this.tidyshowB = true
                }
            },
            subClick() {
                let api;
                let apiquery;
                if (this.apitype == 1) {
                    api = compute
                } else if (this.apitype == 2) {
                    api = cance
                } else if (this.apitype == 3) {
                    api = delivery
                }
                if (this.batchList.length > 0) {
                    apiquery = {
                        ...this.query,
                        optPosition: this.optPosition,
                        list: this.batchList
                    }
                } else {
                    apiquery = {
                        ...this.query,
                        optPosition: this.optPosition,
                        childOrderId: this.spaceinfo.list[0].childOrderId
                    }
                }
                api(apiquery).then(res => {
                    if (res.code == 200) {
                        uni.showToast({
                            title: '操作成功',
                            icon: 'success'
                        })
                        this.tidyshowB = false
                        this.fncapShoppingChildOrderList()
                    } else {
                        uni.showToast({
                            title: res.msg,
                            icon: 'none'
                        })
                    }
                })
            },
            printClick(item) {
                printChildOrder(item.childOrderId).then(res => {
                    if (res.code == 200) {
                        uni.showToast({
                            title: '打印成功',
                            icon: 'success'
                        })
                    } else {
                        uni.showToast({
                            title: res.msg,
                            icon: 'none'
                        })
                    }
                })
            },
            scrolltolower() {
                if (this.list.length < this.allTotal) {
                    this.orderquery.pageNum++
                    let apiquery = {
                        ...this.query,
                        ...this.orderquery
                    };
                    apShoppingChildOrderList(apiquery).then(res => {
                        if (res.code == 200) {
                            this.list = this.list.concat(res.rows)
                        }
                    })
                } else {
                    this.mFlag = true
                }
            },
            scrolltolowerRight(index) {
                if (this.list[index].goodsList.length < this.list[index].allTotal) {
                    this.orderqueryA.pageNum++
                    this.orderqueryA.specsMerchantId = this.list[index].specsMerchantId
                    let api = this.type == 6 || this.type == 3 || this.type == 4 ? DetailOneList : DetailTwoList;
                    let apiquery = {
                        ...this.query,
                        ...this.orderqueryA
                    };
                    api(apiquery).then(res => {
                        if (res.code == 200) {
                            this.list[index].goodsList = this.list[index].goodsList.concat(res.rows)
                        }
                    })
                } else {
                    this.list[index].mFlag = true
                }
            },
            scrolltolowerRightA(index, indexA) {
                if (this.list[index]['goodsList'][indexA].detailList.length < this.list[index]['goodsList'][indexA].allTotal) {
                    this.orderqueryB.pageNum++
                    this.orderqueryB.specsMerchantId = this.list[index]['goodsList'][indexA].specsMerchantId
                    this.orderqueryB.commodityId = this.list[index]['goodsList'][indexA].commodityId
                    let apiquery = {
                        ...this.query,
                        ...this.orderqueryB
                    };
                    commodityList(apiquery).then(res => {
                        if (res.code == 200) {
                            this.list[index]['goodsList'][indexA].detailList = this.list[index]['goodsList'][indexA].detailList.concat(res.rows)
                        }
                    })
                } else {
                    this.list[index]['goodsList'][indexA].mFlag = true
                }
            },
        }
    }
</script>

<style lang="scss" scoped>
	.active-text {
		position: relative;
	}

	.underline-animation {
		position: absolute;
		bottom: -5px;
		left: 0;
		width: 100%;
		height: 2px;
		background-color: #e52309;
		animation: underlineAppear 0.3s ease-in-out;
	}

	@keyframes underlineAppear {
		from {
			width: 0;
		}

		to {
			width: 100%;
		}
	}

	.active-text {
		position: relative;
	}

	.underline-animation {
		position: absolute;
		bottom: -5px;
		left: 0;
		width: 100%;
		height: 2px;
		background-color: #e52309;
		animation: underlineAppear 0.3s ease-in-out;
	}

	@keyframes underlineAppear {
		from {
			width: 0;
		}

		to {
			width: 100%;
		}
	}

	.container {
		display: flex;
		flex-direction: column;
		height: 93vh;
	}

	.listscroll {
		flex: 1;
		// height: calc(100vh - 350rpx);
		overflow: auto;
	}

	::v-deep .u-popup {
		flex: 0;
	}

	.top-bu {
		padding: 0 30rpx;
		display: flex;
		flex-flow: row wrap;
		justify-content: space-between;
		margin-bottom: 20rpx;

		::v-deep .u-button {
			margin: 0;
		}

		// ::v-deep .u-button {
		// 	margin: 0;
		// padding: 40rpx 0;
		// display: flex;
		// flex-flow: row wrap;
		// justify-content: space-between;
		// gap: 20rpx; // 新增：按钮之间的水平间距（根据需求调整）

		// @media (min-width: 768px) {
		//   padding: 60rpx 0;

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


	.allbox {
		background-color: #fff;
		// border-radius: 15rpx;
		box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.2);
		overflow: hidden;
	}

	.list-item {
		width: 100%;
		min-height: 70rpx;
		// height: auto;
		background-color: #ff8428;
		// border-radius: 20rpx;
		box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.2);
		padding: 5px 0px;
		// color: black;
		font-weight: 600;
		font-size: 30rpx;
		color: #fff;
		// padding-bottom: 10px;

		.itedisbox {
			display: flex;
			align-items: center;
			width: 100%;
			// margin-top: 30px;
		}

		// .itedisshu {
		// 	writing-mode: vertical-rl;
		// 	letter-spacing: 8rpx;
		// 	background-color: #ccc;
		// 	width: 60rpx;
		// 	height: 160rpx;
		// 	display: flex;
		// 	align-items: center;
		// 	justify-content: center;
		// 	text-align: center;
		// 	line-height: 1.5;

		// }

		.itediselse {
			width: 100%;
			// padding-left: 25rpx;
		}

		.itedis {
			display: flex;
			justify-content: space-between;
			align-items: center;
			text-align: center;
			// padding-top: 25rpx;
			// padding-left: 20rpx;
			font-size: 32rpx !important;
			font-weight: bold;
			padding: 0 20rpx;
			font-family: STSong;
			// padding-bottom: 20px;
			padding: 15px;

			.specsMerchantName {
				margin-left: -8px;
				// width: 85%;
				// white-space: nowrap;
				// overflow: hidden;
				// text-overflow: ellipsis;

			}


		}


	}

	.list-itema {
		display: flex;
		justify-content: space-between;
		align-items: center;
		background-color: #FFB75E;
		width: 100%;
		min-height: 70rpx;
		height: auto;
		font-weight: 600;
		font-size: 30rpx;
		padding: 20rpx 34rpx;
	}

	.scrlist {
		max-height: 75vh;
	}



	.listB {
		background-color: #fff;
		margin-top: 10rpx;
		border-radius: 20rpx;
		color: #727272;

		.commoditybox {
			display: flex;
			padding: 20rpx 0;
			// padding-right: 0;
			box-sizing: border-box;

			.itemb-img {
				width: 25%;
				margin-left: 5rpx;

				image {
					border-radius: 20rpx;
					width: 100%;
					height: 170rpx;
				}
			}

			.itemb-info {
				// width: 65%;
				padding: 10rpx 15rpx;
				padding-right: 0;
				box-sizing: border-box;
				flex: 1;

				.linetop {
					display: flex;
					flex-direction: column;
					// justify-content: space-between;
					height: 100%;

					.info-top {
						display: flex;
						justify-content: space-between;
						align-items: center;
						min-height: 45rpx;

						// margin-bottom: 15rpx;
						.topfirst {
							font-size: 30rpx;
							font-weight: bold;
						}

						.topsecond {
							font-size: 28rpx;
							color: #A5A5A5;
						}
					}
				}


			}
		}

		.commodityboxA {
			margin-top: 10rpx;
			margin-left: auto;
			margin-right: 0;
			// display: flex;
			// // flex-direction: column;
			// justify-content: flex-end;
			width: 87%;

			.dottedline {
				border-top: 1px solid #ccc;
				width: 100%;
				height: 0;
			}

			.infoboxa {
				color: #999;
				font-size: 26rpx;
				font-weight: 500;

				.info-t {
					display: flex;
					justify-content: space-between;
					align-items: center;
					height: 50rpx;
				}
			}

			.bu-list {
				margin: 20rpx 0;
				display: flex;
				justify-content: space-between;

				.bu-l {
					// text-align: center;
					color: white;
					font-size: 26rpx;
					font-size: 500;
					padding: 15rpx 30rpx;
					background-color: #ff8428;
					border-radius: 20rpx;
					margin-right: 20rpx;
					color: #fff;
				}
			}
		}


	}

	.listB:nth-child(1) {
		margin-top: 0;
	}

	.lista-arrived {
		background-color: #f6f6f6;
		width: 100%;
		min-height: 70rpx;
		height: auto;
		color: #000;
		font-weight: 500;
		font-size: 26rpx;
		padding: 20rpx 20rpx;

		.cardtop {
			width: 100%;
			height: 8rpx;
			background-color: #e2a42b;
		}

		.reachboxinsidea {
			background-color: #ffffff;
			padding: 20rpx 10rpx;

			.infoboxa {
				color: #999;
				font-size: 26rpx;
				font-weight: 500;

				.info-t {
					display: flex;
					justify-content: space-between;
					align-items: center;
					height: 50rpx;

					view {
						height: 50rpx;
						line-height: 50rpx;
					}
				}
			}

			.bu-list {
				padding: 0 25rpx;
				display: flex;
				justify-content: space-between;

				.bu-l {
					// text-align: center;
					color: white;
					font-size: 26rpx;
					font-size: 500;
					padding: 15rpx 30rpx;
					background-color: #ff8428;
					border-radius: 20rpx;
					color: #fff;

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

	.listButton {
		position: fixed;
		bottom: 0;
		left: 0;
		width: 100vw;
		height: 120rpx;
		background-color: #fff;
		padding: 0 60rpx;
		display: flex;
		justify-content: space-between;
		align-items: center;

		.bu-l {
			color: white;
			font-size: 26rpx;
			font-size: 500;
			background-color: #e52309;
			border-radius: 30rpx;
			margin-right: 20rpx;
			text-align: center;
			height: 80rpx;
			width: 150rpx;
			line-height: 80rpx;
		}
	}

	.list-itemb {
		display: flex;
		justify-content: space-between;
		align-items: center;
		width: 100%;
		min-height: 70rpx;
		height: auto;
		font-size: 26rpx;

		padding: 15rpx 45rpx;

		.itemb-img {
			image {
				width: 170rpx;
				height: 170rpx;
				border-radius: 20rpx;
				margin: 0 15rpx;
				margin-right: 80rpx;
			}
		}

		.itemb-title {
			width: 80%;
			display: flex;
			flex-flow: row wrap;
			justify-content: space-between;

			.titlew {
				margin-top: 10rpx;
				width: 210rpx;
			}
		}
	}

	.list-itemb-bu {
		.itemb-title {
			width: 100%;
			padding: 0 30rpx;
			display: flex;
			flex-flow: row wrap;
			justify-content: space-between;

			.titlew {
				margin-top: 10rpx;
				width: 210rpx;
			}
		}


		.bu-list {
			display: flex;

			.bu-l {
				// text-align: center;
				color: white;
				font-size: 26rpx;
				font-size: 500;
				padding: 15rpx 30rpx;
				background-color: #ff8428;
				border-radius: 20rpx;
				margin-right: 20rpx;
				color: #fff;
			}
		}
	}

	.nline {
		margin: auto;
		width: 100%;
		height: 1rpx;
		// box-shadow: 0 1rpx 0 #000;
		background-image: repeating-linear-gradient(to right, #D2D2D2, #D2D2D2);
		background-repeat: repeat-x;
		// background-size: 8px 1px;
	}

	.tidybox {
		height: 90vh;
		width: 90vw;
		overflow-y: auto;
		padding: 10rpx 30rpx;
		margin-top: 40rpx;

		.cardbox {
			width: 100%;
			height: auto;
			box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.2);
			// padding: 10rpx 20rpx;

			.dottedline {
				border-top: 1px solid #ccc;
				width: 100%;
				height: 0;
				text-align: center;
			}

			.cardtop {
				width: 100%;
				height: 10rpx;
				background-color: #e2a42b;
			}

			.commoditybox {
				display: flex;
				padding: 20rpx 25rpx;
				// padding-right: 0;
				box-sizing: border-box;

				.itemb-img {
					width: 25%;
					margin-left: 5rpx;

					image {
						border-radius: 20rpx;
						width: 100%;
						height: 170rpx;
					}
				}

				.itemb-info {
					// width: 65%;
					padding: 10rpx 15rpx;
					padding-right: 0;
					box-sizing: border-box;
					flex: 1;

					.linetop {
						display: flex;
						flex-direction: column;
						// justify-content: space-between;
						height: 100%;

						.info-top {
							display: flex;
							justify-content: space-between;
							align-items: center;
							min-height: 45rpx;

							// margin-bottom: 15rpx;
							.topfirst {
								font-size: 30rpx;
								font-weight: bold;
							}

							.topsecond {
								font-size: 28rpx;
								color: #A5A5A5;
							}
						}
					}


				}
			}

			.commodityboxA {
				padding: 20rpx 25rpx;
				// display: flex;
				// // flex-direction: column;
				// justify-content: flex-end;
				width: 100%;

				.dottedline {
					border-top: 1px solid #ccc;
					width: 100%;
					height: 0;
				}

				.infoboxa {
					color: #999;
					font-size: 26rpx;
					font-weight: 500;

					.info-t {
						display: flex;
						justify-content: space-between;
						align-items: center;
						height: 50rpx;
					}
				}

				.bu-list {
					margin: 20rpx 0;
					display: flex;
					justify-content: space-between;

					.bu-l {
						// text-align: center;
						color: white;
						font-size: 26rpx;
						font-size: 500;
						padding: 15rpx 30rpx;
						background-color: #ff8428;
						border-radius: 20rpx;
						margin-right: 20rpx;
						color: #fff;
					}
				}
			}


		}

	}

	.tidyboxA {
		height: auto;
		width: 70vw;
		overflow-y: auto;
		padding: 40rpx 50rpx;
	}

	.tidyboxB {
		padding: 20rpx 30rpx;
		box-sizing: border-box;
		width: 80vw;
		height: 400rpx;

		.subtitle {
			text-align: center;
			width: 70%;
			height: 70rpx;
			background-color: #ff5918;
			border-radius: 30rpx;
			margin-top: 20rpx;
			color: white;
			font-size: 34rpx;
			line-height: 68rpx;
			font-weight: 600;
			margin: auto;
		}
	}

	::v-deep .u-form-item__body__left {
		width: auto !important;
	}

	// ::v-deep .u-checkbox__icon-wrap--square {
	// 	border-radius: 50%;
	// }
	// ::v-deep .u-button{
	// 	margin: 0;
	// }
	::v-deep .u-checkbox__label--active {
		background-color: green !important;
	}
</style>