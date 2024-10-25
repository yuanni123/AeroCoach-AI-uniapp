<!-- 隐私与用户条款 -->
<template>
  <view class="text-[14px] text-[#999] mt-4 h-50rpx flex justify-center">
    <wd-checkbox
      class="inline-block"
      v-model="agree"
      @change="handleChange"
    ></wd-checkbox>
    <text>已阅读并同意</text>
    <text class="text-[#0B5EFF]">《用户协议》</text>
    <text>和</text>
    <text class="text-[#0B5EFF]">《隐私政策》</text>
  </view>
</template>

<script lang="ts" setup>
  defineOptions({ name: 'Copyright' })
  const agree = ref(false)
  const handleChange = async (agree) => {
    console.log('agree: ', agree)
    uni.$emit('agree-change', { agree: agree.value })
  }
</script>
