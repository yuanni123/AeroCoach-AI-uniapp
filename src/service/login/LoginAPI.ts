import { http, httpGet, httpPost } from '@/utils/http'

/*
 *@Description: 获取租户列表
 *@MethodAuthor: xiaohong
 *@Date: 2024-10-23 11:05:06
 */
export const getTenants = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        Array.from({ length: 20 }, (_, index) => {
          return {
            label: `租户${index}`,
            value: index + 1
          }
        })
      )
    }, 2000)
  })
}

/*
 *@Description: 获取验证码
 *@MethodAuthor: xiaohong
 *@Date: 2024-10-23 11:32:54
 */
export const getCode = (data: Recordable) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(123456)
    }, 2000)
  })
}

export const login = (data) => {
  return http({
    url: '/system/auth/login',
    method: 'POST',
    data
  })
}

export const loginOut = () => {
  return httpPost('/system/auth/logout')
}

export const getInfo = (): Promise<UserInfoVO> => {
  return httpGet<UserInfoVO>('/system/auth/get-permission-info')
}
