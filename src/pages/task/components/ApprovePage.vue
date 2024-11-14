<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '同意'
  }
}
</route>

<template>
  <wd-card>
    <template #title>
      <view class="flex flex-row justify-start items-center font-bold text-md">
        <view>审批意见</view>
      </view>
    </template>
    <view class="border-solid border-1 border-[#E3E2E2]">
      <wd-textarea
        v-model="state.reason"
        placeholder="请输入审批意见1"
        :maxlength="500"
        show-word-limit
        required
      ></wd-textarea>
    </view>
  </wd-card>
  <wd-button
    :block="true"
    :round="false"
    custom-class="mt-8"
    @click="agree()"
    class="m-4"
  >
    <text>同意</text>
  </wd-button>
</template>

<script setup lang="ts">
  import { reactive } from 'vue'
  import { onLoad } from '@dcloudio/uni-app'
  import { approveTask } from '@/service/task/TaskApi'
  const state = reactive({
    id: '', // 任务编号
    reason: '' // 审批意见
  })
  const agree = async () => {}
  onLoad(async (options) => {
    // 非法参数
    if (!options.id) {
      state.id = null
      return
    }
    state.id = options.id
  })
</script>

<style scoped lang="scss"></style>
