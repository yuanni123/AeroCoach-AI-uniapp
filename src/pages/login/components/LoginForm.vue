<!-- 账号密码登录 -->
<template>
  <wd-form :model="loginData.loginForm" ref="loginForm">
    <wd-input
      v-model="loginData.loginForm.username"
      prop="username"
      :rules="[{ required: true, message: '请填写用户名' }]"
      placeholder="请输入用户名"
      prefixIcon="user"
    />

    <wd-input
      v-model="loginData.loginForm.password"
      prop="password"
      :rules="[{ required: true, message: '请填写密码' }]"
      placeholder="请输入密码"
      show-password
      prefixIcon="lock-on"
    />

    <view class="flex items-center justify-between mt-4">
      <wd-checkbox
        v-model="loginData.loginForm.rememberMe"
        prop="rememberMe"
        shape="square"
      >
        记住
      </wd-checkbox>
      <navigator url="forget" class="text-[var(--wot-color-primary)]">
        忘记密码
      </navigator>
    </view>

    <wd-button
      :block="true"
      :round="false"
      custom-class="mt-8"
      @click="handleLogin('userinfo')"
    >
      <text>登录</text>
    </wd-button>

    <wd-button
      :block="true"
      :round="false"
      :plain="true"
      type="info"
      class="mt-4"
      @click="handleLogin('phoneIndex')"
    >
      <text>本机号登录</text>
    </wd-button>

    <!-- 提示组件 -->
    <wd-toast />
  </wd-form>
</template>

<script setup lang="ts">
  import { useToast } from 'wot-design-uni'
  import { login } from '@/service/login/LoginAPI'
  import { useUserStore, useDictStore } from '@/store'
  import * as authUtil from '@/utils/auth'

  const props = defineProps({
    tenantId: {
      // 租户 ID
      type: String
    },
    agree: {
      // 同意登录协议
      type: Boolean,
      required: true,
      default: false
    }
  })

  const toast = useToast() // 提示组件 TODO @ Qiksy 讨论：// 提示组件 这种，我们要不放在 useToast()，作为尾注释，简洁一点。
  const loginForm = ref() // 登录表单 Ref
  const loginData = reactive({
    // 登录信息
    isShowPassword: false, // 是否展示密码
    captchaEnable: import.meta.env.VITE_APP_CAPTCHA_ENABLE,
    tenantEnable: import.meta.env.VITE_APP_TENANT_ENABLE,
    loginForm: {
      tenantId: props.tenantId,
      username: import.meta.env.VITE_APP_DEFAULT_LOGIN_USERNAME || '',
      password: import.meta.env.VITE_APP_DEFAULT_LOGIN_PASSWORD || '',
      captchaVerification: '',
      rememberMe: true // 默认记录我。如果不需要，可手动修改
    }
  })

  /** 执行登录 */
  const handleLogin = (type: string) => {
    if (!props.agree) {
      toast.warning('请阅读并同意《用户协议》和《隐私政策》')
      return
    }
    if (!props.tenantId) {
      toast.warning('请先选择租户!')
      return
    }
    // TODO @xiaohong：建议这种 if (type == 'userinfo') 这种，符合条件，处理完，就 return。就是常说的 if return 原则
    // TODO @xiaohong：改成 await 形式哈；这样 callback 层级浅一点
    if (type === 'userinfo') {
      loginForm.value
        .validate()
        .then(async ({ valid, errors }) => {
          if (valid) {
            try {
              toast.loading('登录中...')
              // todo 校验form数据
              const res = await login(loginData.loginForm)
              // 设置token
              authUtil.setToken(res)
              // 获取用户信息，保存到 store
              const userStore = useUserStore()
              await userStore.setUserInfoAction()
              toast.close()

              // TODO @芋艿：dicttag 机制
              // todo  后续审批在黑名单拦截器内可删除下列两行代码  黑名单拦截器未配置情况下测试时 获取字典信息，保存到 store
              const dictStore = useDictStore()
              await dictStore.setDictMap()
              // 暂时先跳到首页
              // TODO @xiaohong：可以研究下，做个登录的 redirect_uri 机制哇？
              uni.switchTab({
                url: '/pages/work/index'
              })
            } catch (error) {
              toast.close()
            }
          }
        })
        .catch((e) => {
          console.log(e)
        })
    } else {
      uni.navigateTo({ url: '/pages/login/phone-index' })
    }
  }
</script>
