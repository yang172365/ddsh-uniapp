import hasPermi from './permission/hasPermi';
// import Vue from 'vue';

const install = function(Vue) {
  Vue.directive('hasPermi', hasPermi);
};
// if (window.Vue) {
//   window['hasPermi'] = hasPermi;
//   Vue.use(install); // eslint-disable-line
// }

export default install;