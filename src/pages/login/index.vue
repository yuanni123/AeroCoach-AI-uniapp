<route lang="json5" type="page">
{
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '登录页面'
  }
}
</route>

<template>
  <view class="h-full">
    <!-- banner区域 -->
    <Banner />

    <!-- 主要容器区域 -->
    <!-- 480rpx 是上面banner的高度 -->
    <view
      class="h-[calc(100vh-480rpx)] w-full rounded-t-2xl bg-white flex flex-col items-center p-4 box-border"
    >
      <!-- tabs 切换 -->
      <wd-tabs v-model="tab" custom-class="h-full">
        <wd-tab title="用户名登录">
          <LoginForm :agree="agree" />
        </wd-tab>
        <wd-tab title="手机号登录">
          <PhoneLogin />
        </wd-tab>
      </wd-tabs>

      <!-- 更多登录方式 -->
      <MoreLoginWays />

      <!-- 隐私与用户条款 -->
      <Copyright />
    </view>
  </view>
</template>

<script lang="ts" setup>
  // banner
  import Banner from '@/pages/login/components/Banner.vue'
  // 隐私与用户条款
  import Copyright from '@/pages/login/components/Copyright.vue'
  // 更多登录方式
  import MoreLoginWays from '@/pages/login/components/MoreLoginWays.vue'
  // 手机号登录
  import PhoneLogin from '@/pages/login/components/PhoneLogin.vue'
  // 用户名登录
  import LoginForm from '@/pages/login/components/LoginForm.vue'

  const tab = ref(1) // tabs的索引
  const agree = ref(false) // 是否同意协议
  const agreeChange = async (data) => {
    agree.value = data.agree
  }

  onLoad(() => {
    uni.$on('agree-change', agreeChange)
  })

  onMounted(() => {})

  onUnload(() => {
    uni.$off('agree-change')
  })
</script>

<style lang="scss" scoped>
  //
  .login-bg {
    background-image: url('/static/images/login-bg.png');
  }
</style>
