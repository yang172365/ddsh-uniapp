<template>
  <view class="container">
    <u-navbar leftText="返回" title="客户服务" :safeAreaInsetTop="true">
      <view class="u-nav-slot" slot="left" @click="leftClick">
        <u-icon name="arrow-left" size="22" color="#000"></u-icon>
      </view>
      <view class="u-nav-right" slot="right" @click="rightClick">
        <image src="/static/images/scanImg.png" mode=""></image>
      </view>
    </u-navbar>

    <view class="content-wrapper">
      <view class="top-bu">
        <u-button
          class="normal-btn"
          type="warning"
          text="入库订单信息"
          style="width: 45%;margin-top: 30rpx;"
          @click="but(1)"
          v-if="checkPermi(['khfwrkddxx'])"
        ></u-button>
        <u-button
          class="normal-btn"
          type="warning"
          text="分拣订单信息"
          style="width: 45%;margin-top: 30rpx;"
          @click="but(2)"
          v-if="checkPermi(['khfwfjddxx'])"
        ></u-button>
        <u-button
          class="normal-btn"
          type="warning"
          text="到店订单信息"
          style="width: 45%;margin-top: 30rpx;"
          @click="but(3)"
          v-if="checkPermi(['khfwddddxx'])"
        ></u-button>
        <u-button
          class="normal-btn"
          type="warning"
          text="送货到家信息"
          style="width: 45%;margin-top: 30rpx;"
          @click="but(4)"
          v-if="checkPermi(['khfwshdjxx'])"
        ></u-button>
        <u-button
          class="normal-btn"
          type="warning"
          text="历史入库信息"
          style="width: 45%;margin-top: 30rpx;"
          @click="but(5)"
          v-if="checkPermi(['khfwlsrkxx'])"
        ></u-button>
        <u-button
          class="normal-btn"
          type="warning"
          text="历史分拣信息"
          style="width: 45%;margin-top: 30rpx;"
          @click="but(6)"
          v-if="checkPermi(['khfwlsfjxx'])"
        ></u-button>
        <u-button
          class="normal-btn"
          type="warning"
          text="历史到店订单"
          style="width: 45%;margin-top: 30rpx;"
          @click="but(7)"
          v-if="checkPermi(['khfwlsdddd'])"
        ></u-button>
        <u-button
          class="normal-btn"
          type="warning"
          text="历史送货到家"
          style="width: 45%;margin-top: 30rpx;"
          @click="but(8)"
          v-if="checkPermi(['khfwlsshdj'])"
        ></u-button>
      </view>
      <view class="top-bu">
        <u-button
          class="special-btn"
          type="primary"
          text="入 库"
          style="width: 45%;margin-top: 30rpx;"
          @click="but(9)"
          v-if="checkPermi(['khfwrk'])"
        ></u-button>
        <u-button
          class="special-btn"
          type="primary"
          text="分 拣"
          style="width: 45%;margin-top: 30rpx;"
          @click="but(10)"
          v-if="checkPermi(['khfwfj'])"
        ></u-button>
        <u-button
          class="special-btn"
          type="primary"
          text="到店核销"
          style="width: 45%;margin-top: 30rpx;"
          @click="but(11)"
          v-if="checkPermi(['khfwddhx'])"
        ></u-button>
        <u-button
          class="special-btn"
          type="primary"
          text="送货到家"
          style="width: 45%;margin-top: 30rpx;"
          @click="but(12)"
          v-if="checkPermi(['khfwshdj'])"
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
        '/pages/customer/index?type=' + num + '&merchantId=' + this.merchantId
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
          let resultmerchantLineId = JSON.parse(res.result).shoppingOrderId
          let resultchildOrderId;
          const firstKey = Object.keys(JSON.parse(res.result))[0];
          if (firstKey == 'childOrderId') {
            resultchildOrderId = JSON.parse(res.result).childOrderId
          }
          if (firstKey == 'shoppingOrderId') {
            that.$tab.navigateTo(
              '/pages/customer/detail?shoppingOrderId=' + resultmerchantLineId +
              '&type=100'+'&orderType=8'
            );
          } else if (firstKey == 'childOrderId') {
            console.log('resultchildOrderId2', resultchildOrderId);
            that.$tab.navigateTo(
              '/pages/customer/detail?childOrderId=' + resultchildOrderId +
              '&type=100'+'&orderType=8'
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
  padding: 40rpx 0;
  display: flex;
  flex-flow: row wrap;
  justify-content: space-between;
  gap: 20rpx;

  @media (min-width: 768px) {
    padding: 60rpx 0;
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

/* 普通按钮样式优化 */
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

/* 特殊按钮样式 */
::v-deep .special-btn.u-button {
  border-radius: 40rpx;
  border: 1rpx solid #ff8428;
  box-shadow: 0 6rpx 12rpx rgba(255, 132, 40, 0.15);
  transition: all 0.2s ease;
  height: 80rpx;
  font-weight: 600;
  font-size: 32rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ff8428;

  /* 点击效果 */
  &:active {
    transform: translateY(2rpx);
    box-shadow: 0 3rpx 6rpx rgba(255, 132, 40, 0.2);
    background-color: #ff6600;
  }

  /* 文字颜色 */
  .u-button__text {
    color: #fff;
    font-size: 32rpx !important;
    font-weight: bold;
    padding: 0 20rpx;
    font-family: STSong;
  }
}
</style>