<route lang="json5" type="page">
{
  layout: 'tabbar',
  style: {
    navigationBarTitleText: '帮助中心'
  }
}
</route>
<template>
  <view class="helper-page">
    <wd-input
      custom-class="head-input"
      v-model="inputValue"
      prefix-icon="search"
      focus
      clearable
      placeholder="请输入你想咨询的问题"
    ></wd-input>
    <wd-tabs v-model="tab">
      <wd-tab title="热门问题" name="hot">
        <wd-cell-group border>
          <wd-cell
            v-for="(item, idx) in tabContents.get('hot')"
            :title="item.text"
            :key="idx"
            is-link
          >
            <template #icon>
              <view class="prefix-icon">
                <img src="\static\icons\memorandum.png" alt="" />
              </view>
            </template>
          </wd-cell>
        </wd-cell-group>
      </wd-tab>
      <wd-tab title="最近更新" name="lately">
        <wd-cell-group border>
          <wd-cell
            v-for="(item, idx) in tabContents.get('lately')"
            :title="item.text"
            :key="idx"
            is-link
            use-slot
          >
            <template #icon>
              <view class="prefix-icon">
                <img src="\static\icons\memorandum.png" alt="" />
              </view>
            </template>
          </wd-cell>
        </wd-cell-group>
      </wd-tab>
    </wd-tabs>
  </view>
</template>

<script setup lang="ts">
  const inputValue = ref('')
  const tab = ref<string>('hot')
  const tabContents = new Map([
    [
      'hot',
      [
        { text: '如何切换用户?' },
        { text: '如何修改密码?' },
        { text: '如何找回密码?' },
        { text: '如何更新系统?' }
      ]
    ],
    [
      'lately',
      [
        { text: '如何切换用户?' },
        { text: '如何修改密码?' },
        { text: '如何找回密码?' },
        { text: '如何更新系统?' }
      ]
    ]
  ])
</script>

<style scoped lang="scss">
  :deep(.head-input) {
    margin: 5px 8px;
    .wd-input__prefix {
      padding-left: 8px;
      .wd-icon {
        vertical-align: text-top;
      }
    }
  }

  .prefix-icon {
    width: var(--wot-card-fs, var(--wot-fs-content, 18px));
    height: var(--wot-card-fs, var(--wot-fs-content, 24px));
    margin-right: 8px;
    img,
    image {
      width: var(--wot-card-fs, var(--wot-fs-content, 18px));
      height: var(--wot-card-fs, var(--wot-fs-content, 18px));
      vertical-align: sub;
    }
  }
</style>
