<!-- 手机号登录 -->
<template>
  <wd-form :model="loginData.loginForm" ref="loginForm">
    <wd-input
      v-model="loginData.loginForm.phoneNo"
      prop="phoneNo"
      :rules="[
        {
          required: false,
          message: '手机号不正确',
          pattern: phoneReg
        }
      ]"
      placeholder="请输入手机号"
      prefixIcon="phone"
    />
    <view class="mt-5">
      还没有账号？
      <navigator href="#" class="inline text-[var(--wot-color-primary)]">
        注册账号
      </navigator>
    </view>

    <wd-button
      :block="true"
      :round="false"
      custom-class="mt-8"
      @click="getCode"
    >
      <text>下一步</text>
    </wd-button>

    <!-- 提示组件 -->
    <wd-toast />
  </wd-form>
</template>

<script lang="ts" setup>
  import { useToast } from 'wot-design-uni'
  import { phoneReg } from '@/utils/validator'
  import { getCode as getCodeApi } from '@/service/login/LoginAPI'

  defineOptions({ name: 'PhoneLogin' })

  const props = defineProps({
    // 租户id
    tenantId: {
      type: String
    },
    // 同意登录协议
    agree: {
      type: Boolean,
      required: true,
      default: false
    }
  })

  // 提示组件
  const toast = useToast()
  // form ref
  const loginForm = ref()
  // 登录数据
  const loginData = reactive({
    loginForm: {
      tenantId: props.tenantId,
      phoneNo: ''
    }
  })

  /*
   *@Description: 获取验证码
   *@MethodAuthor: xiaohong
   *@Date: 2024-10-23 11:01:14
   */
  function getCode() {
    if (!props.agree) {
      toast.warning('请阅读并同意《用户协议》和《隐私政策》')
      return
    } else if (!props.tenantId) {
      toast.warning('请先选择租户!')
      return
    }

    loginForm.value.validate().then(({ valid, errors }) => {
      if (valid) {
        toast.loading('获取验证码......')
        getCodeApi(loginData.loginForm)
          .then((code) => {
            console.log(code)
            uni.navigateTo({
              url: `/pages/login/registerCode?phoneNo=${loginData.loginForm.phoneNo}&code=${code}`
            })
          })
          .finally(() => {
            toast.close()
          })
      }
    })
  }
</script>
