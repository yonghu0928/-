import Vue from 'vue';
import VueAMap from 'vue-amap';
import App from './App.vue';
import './style.css';

Vue.use(VueAMap);

const amapKey = process.env.VUE_APP_AMAP_KEY;

if (amapKey) {
  VueAMap.initAMapApiLoader({
    key: amapKey,
    plugin: [
      'AMap.Autocomplete',
      'AMap.PlaceSearch',
      'AMap.Scale',
      'AMap.OverView',
      'AMap.ToolBar',
      'AMap.MapType',
      'AMap.PolyEditor',
      'AMap.CircleEditor'
    ],
    v: '1.4.4'
  });
}

new Vue({
  render: h => h(App)
}).$mount('#app');
