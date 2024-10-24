import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getAccessToken, removeToken, setToken } from '@/utils/auth'
import { getInfo, loginOut } from '@/service/login/LoginAPI'
import { currRoute } from '@/utils'

const initState: UserInfoVO = {
  permissions: [],
  roles: [],
  isSetUser: false,
  user: {
    id: 0,
    avatar: '',
    nickname: '',
    deptId: 0
  }
}

export const useUserStore = defineStore(
  'user',
  () => {
    // state

    const userInfo = ref<UserInfoVO>({ ...initState })

    // actions methods
    const setUserInfoAction = async () => {
      // 获取不到accessToken，直接返回
      if (!getAccessToken()) {
        resetState()
        return
      }
      const data = await getInfo()
      userInfo.value = {
        ...data,
        isSetUser: true
      }
    }

    // 设置用户头像
    const setUserAvatarAction = async (avatar: string) => {
      userInfo.value.user.avatar = avatar
    }

    // 设置用户昵称
    const setUserNicknameAction = async (nickname: string) => {
      userInfo.value.user.nickname = nickname
    }

    // 退出登录
    const LogOut = async () => {
      await loginOut()
      removeToken()
      resetState()
    }

    // 重置userInfo
    const resetState = () => {
      userInfo.value = initState
    }

    /*
     *@Description: 登录后的回调
     *@MethodAuthor: xiaohong
     *@Date: 2024-10-24 13:18:58
     */
    const afterLogin = async (params: Recordable) => {
      // 设置token
      setToken(params)
      // 获取用户信息，保存到 store
      await setUserInfoAction()
      const fullPath = currRoute()
      uni.redirectTo({
        url: fullPath.query.redirect || '/pages/work/index'
      })
    }

    // 暴露到外面的方法
    return {
      userInfo,
      setUserInfoAction,
      setUserAvatarAction,
      setUserNicknameAction,
      LogOut,
      resetState,
      afterLogin
    }
  },
  {
    // 持久化
    persist: true
  }
)
