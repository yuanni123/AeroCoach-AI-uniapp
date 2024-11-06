<template>
  <view class="container">
    <wd-sticky>
      <wd-search
        v-model="query.name"
        @focus="focus"
        @search="search"
        @clear="clear"
        maxlength="20"
        custom-class="search-custom-class"
      >
        <template #suffix>
          <view class="filter-box" @click="showfilter">
            <wd-icon
              name="filter"
              size="22px"
              custom-style="filter-custom-style"
            ></wd-icon>
          </view>
        </template>
      </wd-search>
    </wd-sticky>

    <!--  列表容器  -->
    <view class="content">
      <wd-row v-for="(item, index) in list" :key="index">
        <wd-col :span="24">
          <view class="item-box" @click="showItem(item)">
            <view class="list-item-content-title"
              >{{ item.name }}/{{ item.code }}</view
            >
            <wd-gap bg-color="#FFFFFF"></wd-gap>
            <wd-row>
              <wd-col :span="8">
                <view>
                  <wd-tag type="primary" plain>{{ item.type }}</wd-tag>
                </view>
              </wd-col>
              <wd-col :span="12" :offset="4">
                <view style="width: 100%">{{ item.createTime }}</view>
              </wd-col>
            </wd-row>
          </view>
        </wd-col>
      </wd-row>
    </view>
  </view>
  <!--  popup弹窗  -->
  <!-- page-meta 只能是页面内的第一个节点 -->
  <page-meta
    :page-style="`overflow:${show ? 'hidden' : 'visible'};`"
  ></page-meta>

  <wd-popup
    v-model="show"
    lock-scroll
    position="right"
    :safe-area-inset-bottom="true"
    custom-style="width: 70%;border-radius: 20px 0 0 20px;margin-top: 11%;"
    @close="handleClose"
  >
    <wd-row gutter="20">
      <wd-gap bg-color="#FFFFFF"></wd-gap>
      <wd-col :span="24">
        <wd-text text="角色标识" bold size="19px" color="#333333"></wd-text>
        <wd-gap bg-color="#FFFFFF"></wd-gap>
      </wd-col>

      <wd-col :span="24">
        <wd-input v-model="query.code" clearable placeholder="请输入角色标识" />
        <wd-gap bg-color="#FFFFFF" height="160rpx"></wd-gap>
      </wd-col>
      <wd-col :span="24">
        <wd-text text="角色类型" bold size="19px" color="#333333"></wd-text>
        <wd-gap bg-color="#FFFFFF"></wd-gap>
      </wd-col>

      <wd-col :span="24">
        <wd-radio-group v-model="query.type" shape="button">
          <wd-radio :value="1">沃特</wd-radio>
          <wd-radio :value="2">商家后台</wd-radio>
        </wd-radio-group>
        <wd-gap bg-color="#FFFFFF" height="160rpx"></wd-gap>
      </wd-col>

      <wd-col :span="24">
        <wd-text text="创建时间" bold size="19px" color="#333333"></wd-text>
        <wd-gap bg-color="#FFFFFF"></wd-gap>
      </wd-col>
      <wd-col :span="24">
        <wd-datetime-picker v-model="query.createTime" />
        <wd-gap bg-color="#FFFFFF" height="160rpx"></wd-gap>
      </wd-col>
    </wd-row>
  </wd-popup>
  <wd-fab :draggable="true"></wd-fab>
</template>

<script lang="ts" setup>
  import { ref } from 'vue'
  import { getList, deleteRole } from '@/service/role/RoleApi'
  import { onLoad } from '@dcloudio/uni-app'

  // 搜索参数 // TODO @zeyan：改成 queryParams；因为和 router 的 query 命名上有点重叠，会记错
  const query = ref({
    name: '',
    code: '',
    status: 0,
    createTime: '',
    deptId: 151,
    pageNo: 1,
    pageSize: 10
  })

  const list = ref([])
  const show = ref(false)
  // 获取焦点
  const focus = () => {
    console.log('focus')
  }
  // 失去焦点
  const blur = () => {
    console.log('blur')
  }
  // 搜索
  // TODO @zeyan：建议使用 async
  const search = () => {
    query.value.pageNo = 1
    getList(query.value).then((res) => {
      list.value = res.data
    })
  }
  // 清空
  const clear = () => {
    query.value.name = ''
  }

  // TODO @zeyan：showFilter
  const showfilter = () => {
    show.value = true
  }
  // TODO @zeyan：closeFilter；最好保持命名的堆成哈
  const handleClose = () => {
    show.value = false
  }
  const showItem = (item) => {
    console.log(item)
  }
  const handleConfirm = (e) => {
    console.log(e)
  }

  onLoad(async () => {
    const res = await getList(query.value)
    list.value = res.data
  })

  onReachBottom(async () => {
    query.value.pageNo++
    const res = await getList(query.value)
    list.value = list.value.concat(res.data)
  })
</script>

<style lang="scss" scoped>
  .container {
    display: flex;
    flex-direction: column;
    height: 100vh; /* 使容器高度占满整个屏幕 */

    .content {
      padding: 10px;
      background-color: #ffffff;

      .item-box {
        padding: 10px;
        margin-bottom: 5px;
        border: 1px solid #e8e8e8;

        .list-item-content-title {
          font-size: 16px;
          color: #333333;
        }
      }
    }
  }

  .filter-box {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 44px;
    padding: 0 20px;
    background-color: #fff;
  }
</style>
<style lang="scss">
  .filter-custom-style{
    width: 300px;
  }
</style>
