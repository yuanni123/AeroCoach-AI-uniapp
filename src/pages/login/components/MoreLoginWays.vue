<!-- 更多登录方式 -->
<template>
  <view class="w-full">
    <wd-divider class="mt-30rpx">更多登录方式</wd-divider>
    <view class="flex justify-around items-center">
      <view
        class="i-ic:round-wechat w-50rpx h-50px text-[var(--wot-color-primary)]"
      />
      <view class="i-cib:qq w-40rpx h-40px text-[var(--wot-color-primary)]" />
    </view>
  </view>
</template>

<script lang="ts" setup>
  defineOptions({ name: 'MoreLoginWays' })
</script>
