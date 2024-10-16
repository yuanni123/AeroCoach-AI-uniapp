<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '用户信息',
  },
}
</route>
<template>
  <view class="p-4 flex flex-col gap-4">
    <view class="flex w-full items-center justify-center py-15rpx px-10rpx box-border">
      <view
        class="pos-relative rounded-full bg-light-9 w-250rpx h-250rpx flex items-center justify-center overflow-hidden"
      >
        <wd-img-cropper
          v-model="show"
          :img-src="src"
          @confirm="handleConfirm"
          @cancel="handleCancel"
        ></wd-img-cropper>
        <view v-if="!imgSrc" @click="upload">
          <wd-icon name="camera" size="80px" color="#828589"></wd-icon>
        </view>
        <wd-img
          v-if="imgSrc"
          round
          width="250rpx"
          height="250rpx"
          :src="imgSrc"
          mode="aspectFit"
          custom-class="profile-img"
          @click="upload"
        />
        <view
          class="pos-absolute position-bottom-none bg-black bg-op-30 position-left-none position-right-none h-60rpx text-center flex items-center justify-center"
        >
          修改
        </view>
      </view>
    </view>
    <wd-form ref="form2" :model="model">
      <wd-cell-group border>
        <wd-input
          label="用户名"
          label-width="200rpx"
          prop="value1"
          clearable
          v-model="model.value1"
          placeholder="请输入用户名"
          :rules="[{ required: true }]"
        />
        <wd-input
          label="邮箱"
          label-width="200rpx"
          prop="value2"
          clearable
          v-model="model.value2"
          placeholder="邮箱"
          :rules="[
            {
              required: false,
              message: '请输入邮箱',
            },
          ]"
        />
        <wd-cell title="性别" title-width="200rpx">
          <view class="text-left">
            <wd-radio-group v-model="model.value5" inline shape="dot">
              <wd-radio value="1">男</wd-radio>
              <wd-radio value="2">女</wd-radio>
            </wd-radio-group>
          </view>
        </wd-cell>
      </wd-cell-group>
      <wd-cell-group border style="margin-top: 20rpx">
        <wd-cell title="手机号" title-width="200rpx">
          <view class="text-left">132****3456</view>
        </wd-cell>
        <wd-cell title="登录密码" title-width="200rpx">
          <view class="text-left">修改密码</view>
        </wd-cell>
      </wd-cell-group>
      <view style="margin-top: 70rpx">
        <wd-button type="primary" size="large" @click="handleSubmit" block>保持</wd-button>
      </view>
    </wd-form>
  </view>
</template>

<script lang="ts" setup>
import { useUserStore } from '@/store'
import { useMessage, useToast } from 'wot-design-uni'
const message = useMessage()
const userStore = useUserStore()

const src = ref<string>('')
const imgSrc = ref<string>('')
const show = ref<boolean>(false)

const model = reactive<{
  value1: string
  value2: string
  value3: string
  value4: string
  value5: string
}>({
  value1: '',
  value2: '',
  value3: '',
  value4: '',
  value5: '1',
})
const { success: showSuccess } = useToast()
const form = ref()

const validatorMessage = (val) => {
  return /1\d{10}/.test(val)
}

function handleSubmit() {
  form.value
    .validate()
    .then(({ valid, errors }) => {
      if (valid) {
        showSuccess({
          msg: '提交成功',
        })
      }
    })
    .catch((error) => {
      console.log(error, 'error')
    })
}

const handleLogout = async () => {
  message
    .confirm({
      msg: '确定退出登录？',
      title: '退出登录',
    })
    .then(async () => {
      await userStore.LogOut()
      uni.redirectTo({ url: '/pages/login/index' })
    })
}

function upload() {
  uni.chooseImage({
    count: 1,
    success: (res) => {
      const tempFilePaths = res.tempFilePaths[0]
      src.value = tempFilePaths
      show.value = true
    },
  })
}

function handleConfirm(event) {
  const { tempFilePath } = event
  imgSrc.value = tempFilePath
}

function handleCancel(event) {
  console.log('取消', event)
}

const user = ref<any>({})

onLoad((_option) => {
  user.value = userStore.userInfo.user
})
</script>

<style lang="scss" scoped>
//
</style>
