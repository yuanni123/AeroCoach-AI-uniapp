<!-- banner区域 -->
<template>
  <view class="relative w-full h-50">
    <view class="absolute pt-15 pl-8 z-1 text-white">
      <view>
        <text class="text-8 font-700">你好</text>
      </view>
      <view class="mt-4">
        <text class="text-6">欢迎登录芋道快速开发平台</text>
      </view>
    </view>
    <!-- TODO @芋艿：后续把静态资源，放到 CDN -->
    <image
      class="w-full h-full"
      src="/static/images/login-bg.png"
      mode="aspectFill"
    />
  </view>
</template>

<script lang="ts" setup>
  defineOptions({ name: 'Banner' })
</script>
