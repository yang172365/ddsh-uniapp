import Vue from 'vue'
import App from './App'
import store from './store' // store
import plugins from './plugins' // plugins
// import './permission' // permission
import PermissionMixin from './utils/permission';
import uView from '@/uni_modules/uview-ui'
import directive from './directive';
// console.log('directive',directive)
// install(Vue);
// const VConsole = require('vconsole');
//   new VConsole();
Vue.use(uView)
Vue.use(plugins)
Vue.use(directive)
Vue.mixin(PermissionMixin);

Vue.config.productionTip = false
Vue.prototype.$store = store

App.mpType = 'app'

const app = new Vue({
  ...App
})

app.$mount()
