<template>
  <view class="container">
    <u-navbar leftText="返回" title="订单处理" :safeAreaInsetTop="true">
      <view class="u-nav-slot" slot="left" @click="leftClick">
        <u-icon name="arrow-left" size="22" color="#000"></u-icon>
      </view>
      <view class="u-nav-right" slot="right" @click="rightClick">
        <image src="/static/images/scanImg.png" mode=""></image>
      </view>
    </u-navbar>

    <view class="content-wrapper">
      <view class="top-bu">
        <!-- 第一行按钮 -->
        <u-button
          class="normal-btn"
          type="warning"
          text="订单信息查看"
          style="width: 45%;"
          @click="but(1)"
          v-if="checkPermi(['shddfhxxck'])"
        ></u-button>
        <u-button
          class="normal-btn"
          type="warning"
          text="历史订单信息查看"
          style="width: 45%;"
          @click="but(2)"
          v-if="checkPermi(['shddfhls'])"
        ></u-button>
      </view>
      
      <view class="top-bu">
        <!-- 第二行按钮 -->
        <u-button
          class="normal-btn"
          type="warning"
          text="理货信息查看"
          style="width: 45%;"
          @click="but(3)"
          v-if="checkPermi(['shddlhxxck'])"
        ></u-button>
        <u-button
          class="normal-btn"
          type="warning"
          text="历史理货信息查看"
          style="width: 45%;"
          @click="but(4)"
          v-if="checkPermi(['shddcllslh'])"
        ></u-button>
      </view>
      
      <view class="top-bu">
        <!-- 第三行按钮 -->
        <u-button
          class="normal-btn"
          type="warning"
          text="待取货订单信息"
          style="width: 45%;"
          @click="but(5)"
          v-if="checkPermi(['shddclqhddxx'])"
        ></u-button>
      </view>
      
      <view class="top-bu">
        <!-- 第四行按钮 -->
        <u-button
          class="special-btn"
          type="primary"
          text="理货(当日)"
          style="width: 45%;"
          @click="but(6)"
          v-if="checkPermi(['shddcllhdr'])"
        ></u-button>
        <u-button
          class="special-btn"
          type="primary"
          text="发货(当日)"
          style="width: 45%;"
          @click="but(7)"
          v-if="checkPermi(['shddfhdr'])"
        ></u-button>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      merchantId: ''
    }
  },
  onLoad(op) {
    console.log('op', op);
    this.merchantId = op.merchantId
  },
  methods: {
    but(num) {
      this.$tab.navigateTo(
        '/pages/orderProcessingA/index?type=' + num + '&merchantId=' + this.merchantId
      );
    },
    leftClick() {
      uni.navigateBack({
        delta: 1
      });
    },
    rightClick() {
      let that = this
      uni.scanCode({
        scanType: ['qrCode'],
        onlyFromCamera: true,
        success: (res) => {
          let resultmerchantLineId = JSON.parse(res.result).childOrderId
          const firstKey = Object.keys(JSON.parse(res.result))[0];
          if (firstKey == 'childOrderId') {
            that.$tab.navigateTo(
              '/pages/orderProcessingA/detail?childOrderId=' + resultmerchantLineId +
              '&orderType=2'
            );
          } else {
            uni.showToast({
              title: '该订单不支持当前操作',
              icon: 'none'
            })
          }
        },
        fail: (err) => {
          uni.showToast({
            title: "取消扫码",
            icon: "none",
          });
        },
      });
    },
  }
}
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background-color: #f7f9fc;
}

.content-wrapper {
  padding: 30rpx 60rpx;
  max-width: 1200px;
  margin: 0 auto;
}

.top-bu {
  padding: 20rpx 0; /* 调整行间距 */
  display: flex;
  flex-flow: row wrap;
  justify-content: space-between; /* 保持左右对齐，非居中 */
  gap: 20rpx;

  @media (min-width: 768px) {
    padding: 30rpx 0;
  }
}

.u-nav-right {
  image {
    width: 50rpx;
    height: 50rpx;
  }
}

::v-deep .u-navbar--fixed {
  position: relative;
}

::v-deep .u-navbar__content__title {
  font-size: 16px;
  font-weight: 700;
}

/* 普通按钮样式 - 保持统一对齐 */
::v-deep .normal-btn .u-button__text {
  color: #ff8428;
  font-weight: 500;
  font-size: 24rpx;
  line-height: 1.3;
  padding: 0 10rpx;
  text-align: center; /* 文字居中，但按钮整体左对齐排列 */
}

::v-deep .normal-btn.u-button {
  background-color: #ffffff;
  border: 1rpx solid #ff8428;
  border-radius: 12rpx;
  box-shadow: 0 6rpx 12rpx rgba(255, 132, 40, 0.15);
  transition: all 0.2s ease;
  height: 80rpx;
  margin-top: 10rpx; /* 统一的顶部间距 */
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

/* 理货/发货按钮样式 */
::v-deep .special-btn.u-button {
  border-radius: 40rpx;
  border: 1rpx solid #ff8428;
  box-shadow: 0 6rpx 12rpx rgba(255, 132, 40, 0.15);
  transition: all 0.2s ease;
  height: 80rpx;
  margin-top: 10rpx; /* 统一的顶部间距 */
  font-weight: 600;
  font-size: 32rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ff8428;

  &:active {
    transform: translateY(2rpx);
    box-shadow: 0 3rpx 6rpx rgba(255, 132, 40, 0.2);
    background-color: #ff6600;
  }

  .u-button__text {
    color: #fff;
    font-size: 32rpx !important;
    font-weight: bold;
    padding: 0 20rpx;
	font-family:STSong;
  }
}
</style>