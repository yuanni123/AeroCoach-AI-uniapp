import { httpGet, httpPost } from '@/utils/http'
import Mock from 'mockjs'

export interface RoleVO {
  id: number
  name: string
  code: string
  sort: number
  data_scope: string
  data_scope_dept_ids: string
  status: number
  type: number
  remark: string
  createTime: string
}

const useMock = import.meta.env.VITE_USE_MOCK === 'true'

export const getList = (query: object) => {
  if (useMock) {
    return new Promise((resolve) => {
      const data = Mock.mock({
        'data|10': [
          {
            'id|+1': 1,
            name: '@name',
            code: '@word',
            'sort|1-100': 1,
            data_scope: '@word',
            data_scope_dept_ids: '@word',
            'status|1-2': 1,
            'type|1-2': '@word',
            remark: '@sentence',
            createTime: '@datetime'
          }
        ]
      })
      resolve({ data: data.data })
    })
  } else {
    return httpGet('/system/role/page', query)
  }
}
export const getInfo = (id: number): Promise<RoleVO> => {
  return httpGet<RoleVO>('/system/role/get?id=' + id)
}

export const createRole = (data: object) => {
  return httpPost('/system/role/create', data)
}

export const updateRole = (data: object) => {
  return httpPost('/system/role/update', data)
}

export const deleteRole = (id: number) => {
  return httpPost('/system/role/delete' + { id })
}
