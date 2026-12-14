// 宿主工程（HRP）集成时注入真实 Vuex store 实例；独立构建时使用安全空实现。
// 用法：import { injectStore } from 'pai-portal-component/store' 后传入宿主 store。
const store = { getters: {} }

export function injectStore (instance) {
  if (instance && instance.getters) {
    store.getters = instance.getters
  }
}

export default store
