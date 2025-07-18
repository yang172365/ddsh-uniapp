<template>
  <view class="index">
    <!-- 顶部区域 -->
    <view class="header">
      <view class="header-content">
        <text class="header-title">商户管理系统</text>
        <text class="header-subtitle">高效便捷的订单处理平台</text>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="index-content">
      <view class="grid-body">
        <uni-grid :column="2" :showBorder="false">
          <!-- 订单处理 -->
          <uni-grid-item v-if="checkPermi(['shddcllhdr','shddcllslh','shddlhxxck','shddfhdr','shddfhls','shddfhxxck','shddclqhddxx'])">
            <view class="grid-item-box" @click="handlePage(1)">
              <view class="card-icon bg-orange-100">
                <image src="/static/images/ddcl.png" mode=""></image>
              </view>
              <text class="card-title">订单处理</text>
              <text class="card-desc">高效处理各类订单，提升服务效率</text>
            </view>
          </uni-grid-item>
          
          <!-- 订单管理 -->
          <uni-grid-item v-if="checkPermi(['shddzzdh','shddzzfh','shddzzzzddxxck','shddzzlszzddxxck'])">
            <view class="grid-item-box" @click="handlePage(2)">
              <view class="card-icon bg-orange-100">
                <image src="/static/images/ddgl.png" mode=""></image>
              </view>
              <text class="card-title">订单管理</text>
              <text class="card-desc">全面管理订单状态，实时掌握业务情况</text>
            </view>
          </uni-grid-item>
          
          <!-- 订单配送 -->
          <uni-grid-item v-if="checkPermi(['ddpsqh','ddpsdh','ddpsxsck','ddpslsxxck'])">
            <view class="grid-item-box" @click="handlePage(3)">
              <view class="card-icon bg-orange-100">
                <image src="/static/images/ddps.png" mode=""></image>
              </view>
              <text class="card-title">订单配送</text>
              <text class="card-desc">优化配送流程，提高客户满意度</text>
            </view>
          </uni-grid-item>
          
          <!-- 客户服务 -->
          <uni-grid-item v-if="checkPermi(['khfwrk','khfwrkddxx','khfwlsrkxx','khfwddhx','khfwddddxx','khfwlsdddd','khfwshdj','khfwshdjxx','khfwlsshdj','khfwfj','khfwfjddxx','khfwlsfjxx'])">
            <view class="grid-item-box" @click="handlePage(4)">
              <view class="card-icon bg-orange-100">
                <image src="/static/images/khfw.png" mode=""></image>
              </view>
              <text class="card-title">客户服务</text>
              <text class="card-desc">快速响应客户需求，提升服务质量</text>
            </view>
          </uni-grid-item>
        </uni-grid>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      dataList: [
        {
          id: 1,
          image: "/static/profile.jpg",
          text: "订单处理",
          page: "/pages/orderProcessing/index",
          title: "商户",
        },
        {
          id: 2,
          image: "/static/profile.jpg",
          text: "订单管理",
          page: "/pages/orderProcessing/index",
          title: "商户",
        },
        {
          id: 3,
          image: "/static/profile.jpg",
          text: "订单配送",
          page: "/pages/orderDelivery/index",
          title: "商户",
        },
        {
          id: 4,
          image: "/static/profile.jpg",
          text: "客户服务",
          page: "/pages/orderProcessing/index",
          title: "商户",
        },
      ],
    };
  },
  onLoad() {
  },
  methods: {
    handlePage(val) {
      this.valId = val
      if (this.valId == 1) {
        this.$tab.navigateTo(
          '/pages/orderProcessingA/choose'
        );
      } else if (this.valId == 3) {
        this.$tab.navigateTo(
          '/pages/delivery/choose'
        );
      } else if (this.valId == 2) {
        this.$tab.navigateTo(
          '/pages/transfer/choose'
        );
      } else if (this.valId == 4) {
        this.$tab.navigateTo(
          '/pages/customer/choose'
        );
      }
    },
  },
};
</script>

<style lang="scss" scoped>
/* 全局样式 */
.index {
  background-color: white;
  min-height: 100vh;
}

/* 头部样式 */
.header {
  background: linear-gradient(90deg, #ff8428 0%, #ff6b00 100%);
  padding: 30rpx 30rpx 40rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 20rpx;
    background: linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, transparent 100%);
  }
}

.header-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.header-title {
  color: white;
  font-size: 40rpx;
  font-weight: 600;
  margin-bottom: 8rpx;
  text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.1);
  letter-spacing: 1rpx;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -8rpx;
    left: 50%;
    transform: translateX(-50%);
    width: 60rpx;
    height: 3rpx;
    background-color: white;
    border-radius: 1.5rpx;
  }
}

.header-subtitle {
  color: rgba(255, 255, 255, 0.85);
  font-size: 24rpx;
  margin-top: 20rpx;
  letter-spacing: 0.5rpx;
}

/* 内容区域样式 */
.index-content {
  padding: 40rpx 20rpx;
}

.grid-body {
  margin-top: 10rpx;
}

/* 卡片样式 */
.grid-item-box {
  margin: 15rpx 10rpx;
  padding: 35rpx 25rpx;
  border-radius: 18rpx;
  background: #fff9f3;
  border: 1rpx solid #ffe8d4;
  box-shadow: 0 4rpx 12rpx rgba(255, 132, 40, 0.08);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 0;
    height: 4rpx;
    background: linear-gradient(90deg, #ff8428 0%, #ff6b00 100%);
    transition: width 0.3s ease;
    z-index: 1;
  }
  
  &:hover {
    transform: translateY(-4rpx);
    box-shadow: 0 8rpx 20rpx rgba(255, 132, 40, 0.15);
    border-color: #ffd9bf;
    
    &::before {
      width: 100%;
    }
  }
  
  &:active {
    transform: translateY(-2rpx);
    box-shadow: 0 4rpx 12rpx rgba(255, 132, 40, 0.1);
  }
}

.card-icon {
  width: 90rpx;
  height: 90rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20rpx;
  background-color: rgba(255, 132, 40, 0.12);
  border: 1rpx solid rgba(255, 132, 40, 0.15);
  
  image {
    width: 54rpx;
    height: 54rpx;
  }
}

.card-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 15rpx;
  text-align: center;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -8rpx;
    left: 50%;
    transform: translateX(-50%);
    width: 36rpx;
    height: 2rpx;
    background-color: #ff8428;
    border-radius: 1rpx;
  }
}

.card-desc {
  font-size: 24rpx;
  color: #666;
  text-align: center;
  line-height: 1.5;
  margin-top: 20rpx;
  padding: 0 10rpx;
  max-width: 90%;
  margin: 20rpx auto 0;
  
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: all 0.3s ease;
  
  .grid-item-box:hover & {
    color: #444;
  }
}
</style>