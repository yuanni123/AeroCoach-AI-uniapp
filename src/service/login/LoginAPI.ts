import { http, httpGet, httpPost } from '@/utils/http'

/** 获取租户列表 */
// TODO @xiaohong：字段调整下。返回 id = 租户 id（number 类型）；name = 租户名字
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

// TODO @xiaohong：可以用 mockjs 哈。项目已经使用了
/** 获取验证码 */
export const getCode = (data: Recordable) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(123456)
    }, 2000)
  })
}

/** 账号 + 密码登录 */
export const login = (data: object) => {
  return http({
    url: '/system/auth/login',
    method: 'POST',
    data
  })
}

/** 退出 */
export const loginOut = () => {
  return httpPost('/system/auth/logout')
}

/** 获取用户信息 */
export const getInfo = (): Promise<UserInfoVO> => {
  return httpGet<UserInfoVO>('/system/auth/get-permission-info')
}
