<script>
  import config from './config'
  import { getToken } from '@/utils/auth'

  export default {
    onLaunch: function() {
      this.initApp()
	  uni.hideTabBar();
    },
    methods: {
      // 初始化应用
      initApp() {
        // 初始化应用配置
        this.initConfig()
        // 检查用户登录状态
        //#ifdef H5
        this.checkLogin()
        //#endif
      },
      initConfig() {
        this.globalData.config = config
      },
      checkLogin() {
        if (!getToken()) {
			console.log('触发触发触发');
          uni.reLaunch({ url: '/pages/login' })
        }
      }
    }
  }
</script>

<style lang="scss">
  @import '@/static/scss/index.scss';
  @import "@/uni_modules/uview-ui/index.scss";
  ::v-deep .uni-system-preview-image {
  	z-index: 10076;
  }
  ::v-deep uni-modal{
	z-index: 10076 !important;
  }

</style>
