import Vue from 'vue'
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import { install } from '../src/index'

Vue.use(ElementUI)
// demo 环境注册宿主提供的拖拽指令（真实宿主自行注册）
Vue.directive('dialog-drag', {})
install(Vue)

new Vue({
  el: '#app',
  template: '<div style="padding: 20px"><hello-world name="demo" /></div>'
})
