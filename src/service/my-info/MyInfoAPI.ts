import { http, httpGet, httpPost } from '@/utils/http'

/**
 * 获取用户信息
 */
export const getUserProfile = () => {
  return httpGet('/system/user/profile/get')
}
/**
 * 修改用户个人信息
 */
export const userProfileUpdate = (data) => {
  return http({
    url: '/system/user/profile/update',
    method: 'PUT',
    data
  })
}
/**
 * 修改用户个人密码
 */
export const userProfileUpdatePassword = (data) => {
  return http({
    url: '/system/user/profile/update-password',
    method: 'PUT',
    data
  })
}
