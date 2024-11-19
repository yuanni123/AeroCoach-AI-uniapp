<!-- 我的界面 -->
<route lang="json5" type="page">
{
  layout: 'tabbar',
  style: {
    navigationBarTitleText: '我的信息'
  }
}
</route>
<template>
  <!-- TODO @芋艿：把 my/index.vue 掉，复制到 pages/my/index.vue 下，然后把相关的登录状态补上 -->
  <view class="main">
    <view class="head-card customer-card">
      <wd-row :gutter="10" style="display: block; height: 50px">
        <wd-col :span="4">
          <div class="user-avatar">
            <wd-img
              custom-class="avatar"
              mode="center"
              round
              :src="avatar ? avatar : '/static/images/avatar2.jpg'"
            />
          </div>
          <div style="display: block"></div>
        </wd-col>
        <wd-col :span="12">
          <div v-if="nickname" class="user-name">{{ nickname }}</div>
          <div v-else style="letter-spacing: 0.2rem" class="ml-5">
            <wd-text
              text="未登录"
              bold
              size="18px"
              color="#a9a9a9"
              :lines="2"
              lineHeight="50px"
              @click="handleLogin"
            ></wd-text>
          </div>
        </wd-col>
        <wd-col :span="8">
          <div
            class="flex justify-center items-center h50px"
            @click="handleToUserInfo"
          >
            <wd-button
              size="small"
              type="info"
              icon="info-circle"
              plain
              hairline
              >个人信息</wd-button
            >
          </div>
        </wd-col>
      </wd-row>
    </view>

    <view class="customer-card">
      <wd-row :gutter="0" style="display: block; height: 32px">
        <wd-col custom-class="card-line" :span="3">
          <img src="/static/icons/message.png" alt="" class="card-icon" />
        </wd-col>
        <wd-col custom-class="card-line card-title" :span="14"> 站内信 </wd-col>
      </wd-row>
    </view>

    <view class="customer-card">
      <wd-row :gutter="0" style="display: block; height: 32px">
        <wd-col custom-class="card-line" :span="3">
          <img src="/static/icons/help.png" alt="" class="card-icon" />
        </wd-col>
        <div @click="handleToHelper">
          <wd-col custom-class="card-line card-title" :span="14">
            帮助中心
          </wd-col>
          <wd-col custom-class="card-line card-line-end card-title" :span="7">
            >
          </wd-col>
        </div>
      </wd-row>
      <div class="title-flex"></div>
      <wd-row :gutter="0" style="display: block; height: 32px">
        <wd-col custom-class="card-line" :span="3">
          <img src="/static/icons/contact.png" alt="" class="card-icon" />
        </wd-col>
        <div @click="handleToContactService">
          <wd-col custom-class="card-line card-title" :span="14">
            联系客服
          </wd-col>
          <wd-col
            custom-class="card-line card-line-end card-title"
            :span="7"
            style="color: darkgrey; white-space: nowrap"
          >
            >
          </wd-col>
        </div>
      </wd-row>
      <div class="title-flex"></div>
      <wd-row :gutter="0" style="display: block; height: 32px">
        <wd-col custom-class="card-line" :span="3">
          <img src="/static/icons/setting.png" alt="" class="card-icon" />
        </wd-col>
        <div @click="handleToSystemSetting">
          <wd-col custom-class="card-line card-title" :span="14">
            系统设置
          </wd-col>
          <wd-col custom-class="card-line card-line-end card-title" :span="7">
            >
          </wd-col>
        </div>
      </wd-row>
    </view>
  </view>
</template>

<script setup lang="ts">
  // TODO @runslowly：处理未登录状态
  // TODO @runslowly：处理已登录的信息

  // TODO @runslowly：https://docs.qq.com/doc/DUGVWbXB0cE1pTFh1，对应第一个板块是（个人信息、站内信）、第二个版本是（联系客服、帮助中心、系统设置）
  // TODO @runslowly：1、个人信息，跳转到个人信息，就可以了
  // TODO @站内信：2、弹出个提示就好。后续再单独拆任务
  // TODO @联系客服：参考文档。就放一个二维码、拨打电话那个。
  // TODO @帮助中心：参考文档。帮助内容就写死就好了，主要有个列表就 ok 拉
  // TODO @系统设置：参考文档。重点是支持退出、和关于我们
  import { useUserStore } from '@/store'
  import { useMessage } from 'wot-design-uni'
  import { getAccessToken } from '@/utils/auth'
  const message = useMessage()

  const userStore = useUserStore()
  const {
    userInfo: {
      user: { avatar, nickname }
    }
  } = userStore

  const handleLogin = () => {
    uni.redirectTo({ url: '/pages/login/index' })
  }
  const handleLogout = async () => {
    message
      .confirm({
        msg: '确定退出登录？',
        title: '退出登录'
      })
      .then(async () => {
        await userStore.LogOut()
        uni.redirectTo({ url: '/pages/login/index' })
      })
  }
  const handleToUserInfo = () => {
    uni.navigateTo({ url: '/pages/my-info/index' })
  }
  const handleToHelper = () => {
    uni.navigateTo({ url: '/pages/my/helper/index' })
  }
  const handleToContactService = () => {
    uni.navigateTo({ url: '/pages/my/contact-service/index' })
  }
  const handleToSystemSetting = () => {
    uni.navigateTo({ url: '/pages/my/system-setting/index' })
  }

  const user = ref<any>({})

  onLoad((_option) => {
    //
    user.value = userStore.userInfo.user
  })
</script>
<style scoped lang="scss">
  .title-flex {
    display: flex;
    align-items: center;
    font-size: 0.4rem;
    color: ghostwhite;
  }

  .title-flex::before,
  .title-flex::after {
    flex: 1;
    height: 1px;
    margin: 4px 0px;
    content: '';
    background: ghostwhite;
  }

  .icon-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2px 8px;
    font-size: 12px;
    color: #6c757d;
    text-align: center;
    cursor: pointer;
    background-color: #ffffff;
    border: 1px ghostwhite;
    border-radius: 5px;
    transition: background-color 0.3s;
  }

  .icon-btn.button-hover {
    background-color: ghostwhite;
  }

  .icon-btn .icon {
    width: 16px;
    height: 16px;
    margin-right: 6px;
  }

  .icon-btn:focus {
    outline: none;
  }

  .card-icon {
    width: 24px;
    height: 24px;
    padding: 0px;
    //display: block;
    //margin-right: 6px;
  }

  :deep(.card-line) {
    display: flex;
    align-items: center;
    float: left;
    height: 100%;
    font-size: var(--wot-card-fs, var(--wot-fs-content, 14px));
    line-height: var(--wot-card-fs, var(--wot-fs-content, 24px));
  }

  :deep(.card-title) {
    font-weight: bold;
    white-space: nowrap;
  }

  :deep(.card-line-end) {
    justify-content: flex-end;
    //text-align: end;
  }

  .main {
    background-color: #f2f1f5;

    .customer-card {
      padding: var(--wot-card-padding, 0 var(--wot-size-side-padding, 15px));
      //margin-top:50px;
      //padding: 10px 0px;
      padding-top: 10px;
      padding-bottom: 10px;
      margin: var(--wot-card-margin, 0 var(--wot-size-side-padding, 15px));
      margin-bottom: 12px;
      font-size: var(--wot-card-fs, var(--wot-fs-content, 14px));
      line-height: var(--wot-card-line-height, 1.1);
      background-color: var(--wot-card-bg, var(--wot-color-white, white));
      border-radius: var(--wot-card-radius, 8px);
      box-shadow: var(
        --wot-card-shadow-color,
        0px 4px 8px 0px rgba(0, 0, 0, 0.02)
      );
    }

    .head-card {
      margin-top: 50px;

      .user-avatar {
        display: flex;
      }

      :deep(.avatar) {
        flex: 1;
        width: 50px; /* 或者使用具体的像素值 */
        height: 50px; /* 设置固定高度 */
        border-radius: 10px;
        transform: translateY(-20px);
      }

      .user-name {
        align-content: center;
        justify-content: center;
        height: 100%;
        font-size: 16px;
        font-weight: bold;
        color: darkgrey;
        text-align: center;
      }
    }
  }
</style>
