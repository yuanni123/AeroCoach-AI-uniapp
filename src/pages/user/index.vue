<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '用户管理'
  }
}
</route>

<template>
  <view>
    <wd-sticky>
      <wd-search
        v-model="keyword"
        :maxlength="20"
        cancel-txt="搜索"
        class="!w-[100vw] mb-3"
        @clear="getUserList"
        @focus="getUserList"
        @search="getUserList"
      />
    </wd-sticky>
    <wd-card
      v-for="user in userList"
      :key="user.id"
      :title="`${user.username}-【${user.job}】`"
    >
      <view class="flex gap-3 items-center">
        <wd-img
          :src="user.avatar"
          width="64"
          height="64"
          :round="true"
          class="flex-none"
        />

        <view class="flex flex-col">
          <wd-text :text="user.tel" prefix="电话：" :lines="1" />
          <wd-text :text="user.email" prefix="邮箱：" :lines="1" />
          <wd-text :text="user.deptInfo" prefix="部门：" :lines="1" />
        </view>
      </view>
      <template #footer>
        <view>
          <wd-button size="small" icon="edit" class="mr-1">编辑</wd-button>
          <wd-button size="small" icon="delete" plain type="error"
            >删除</wd-button
          >
        </view>
      </template>
    </wd-card>
    <wd-loadmore :state="loadmoreState" @reload="getUserList" />
  </view>
</template>

<script lang="ts" setup>
  import { getList, UserVO } from '@/service/user/UserApi'

  const keyword = ref()
  // TODO @xiaohong：loadMoreState，拼写错误哈。另外，'loading' | 'finished' | 'error' 可以枚举起来哇。
  const loadmoreState = ref<'loading' | 'finished' | 'error'>('loading')
  const totalCount = ref(0)
  const userList = ref<UserVO[]>([])
  // TODO @xiaohong：搞成 /** */ 这种注释哈。。代码行尽量少点
  /*
   *@Description: 获取用户列表
   *@MethodAuthor: xiaohong
   *@Date: 2024-11-27 19:37:39
   */
  async function getUserList() {
    try {
      const { data, total } = await getList()
      totalCount.value = total
      userList.value = userList.value.concat(data)
      if (userList.value.length === totalCount.value) {
        loadmoreState.value = 'finished'
      } else {
        loadmoreState.value = 'loading'
      }
    } catch (error) {
      loadmoreState.value = 'error'
    }
  }

  onReachBottom(() => {
    if (userList.value.length >= totalCount.value) {
      loadmoreState.value = 'finished'
    } else {
      getUserList()
    }
  })

  onMounted(() => {
    getUserList()
  })
</script>

<style lang="scss" scoped>
  //
</style>
