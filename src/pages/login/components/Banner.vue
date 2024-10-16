<!-- banner区域 -->
<template>
  <view class="relative w-full h-480rpx">
    <view class="absolute pt-[116rpx] pl-[68rpx] z-1 text-white">
      <view>
        <text class="text-[64rpx] font-700">你好</text>
      </view>
      <view class="mt-[36rpx]">
        <text class="text-[36rpx]">欢迎登录芋道快速开发平台</text>
      </view>
    </view>
    <!-- TODO @芋艿：后续把静态资源，放到 CDN -->
    <image class="w-full" src="/static/images/login-bg.png" mode="aspectFit" />
  </view>
</template>

<script lang="ts" setup>
  defineOptions({ name: 'Banner' })
</script>
