import { http, httpGet, httpPost } from '@/utils/http'

export type DictDataVO = {
  id: number | undefined
  sort: number | undefined
  label: string
  value: string
  dictType: string
  status: number
  colorType: string
  cssClass: string
  remark: string
  createTime: Date
}

export const getSimpleDictDataList = (): Promise<DictState> => {
  return httpGet<DictState>('/system/dict-data/simple-list')
}
