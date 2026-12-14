// 宿主工程（HRP）集成时注入真实 vue-router 实例；独立构建时退化为空操作。
// 用法：import { injectRouter } from 'pai-portal-component/router' 后传入宿主 router。
const router = { push () {} }

export function injectRouter (instance) {
  if (instance && typeof instance.push === 'function') {
    router.push = instance.push.bind(instance)
  }
}

export default router
