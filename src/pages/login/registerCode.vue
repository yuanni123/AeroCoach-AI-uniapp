<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '获取验证码'
  }
}
</route>

<template>
  <view class="h-full bg-white p-4">
    <view class="text-5 mb-4">验证手机号</view>
    <view class="text-3.5">
      请输入发送至
      <em>{{ phoneNo.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1****$2') }}</em>
      的6位验证码,有效期10分钟。如未收到,请重新获取验证码
    </view>

    <!-- 密码输入框 -->
    <wd-password-input
      v-model="code"
      :mask="false"
      :focused="showKeyboard"
      class="my-4!"
      @focus="showKeyboard = true"
    />

    <view v-if="codeDisabled"> {{ loadTime }}秒后可重新获取验证码<br /> </view>
    <wd-button v-else :block="true" @click="getCode">获取验证码</wd-button>

    <!-- 数字键盘 -->
    <wd-number-keyboard v-model:visible="showKeyboard" v-model="code" />
    <!-- 提示组件 -->
    <wd-toast />
  </view>
</template>

<script lang="ts" setup>
  import { useToast } from 'wot-design-uni'
  import { getCode as getCodeApi } from '@/service/login/LoginAPI'

  // 提示组件
  const toast = useToast()
  // 手机号
  const phoneNo = ref()
  // 验证码
  const code = ref()
  // 定时器
  const timer = ref(0)
  const loadTime = ref(3)
  const codeDisabled = ref(true)
  // 数字键盘
  const showKeyboard = ref(true)

  function getTime() {
    loadTime.value--
    if (loadTime.value === 0) {
      clearInterval(timer.value)
      codeDisabled.value = false
      showKeyboard.value = false
    }
  }

  /*
   *@Description: 获取验证码
   *@MethodAuthor: xiaohong
   *@Date: 2024-10-23 16:50:57
   */
  function getCode() {
    toast.loading('获取验证码......')
    getCodeApi({
      phoneNo: phoneNo.value
    })
      .then((code) => {
        loadTime.value = 60
        codeDisabled.value = true
        showKeyboard.value = true
        timer.value = setInterval(getTime, 1000)
        toast.loading({ msg: '验证码已发送......', duration: 2000 })
      })
      .finally(() => {
        // toast.close()
      })
  }

  onLoad((option) => {
    phoneNo.value = option.phoneNo
    code.value = option.code
    timer.value = setInterval(getTime, 1000)
  })
</script>
