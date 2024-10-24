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

    <!-- 租户选择 -->
    <wd-select-picker
      v-model="currentTenant.value"
      :columns="tenantList"
      :use-default-slot="true"
      :filterable="true"
      :loading="loading"
      type="radio"
      title="请选择租户"
      @confirm="selectTenant"
    >
      <view
        class="absolute top-3 right-3 z-1 flex gap-1 text-white text-3 items-center"
      >
        <view>{{ currentTenant.label || '请选择租户' }}</view>
        <view class="i-mdi:settings-outline w-5 h-5" />
      </view>
    </wd-select-picker>

    <!-- TODO @芋艿：后续把静态资源，放到 CDN -->
    <image
      class="w-full h-full"
      src="/static/images/login-bg.png"
      mode="aspectFill"
    />
  </view>
</template>

<script lang="ts" setup>
  import { getTenants } from '@/service/login/LoginAPI'

  defineOptions({ name: 'Banner' })

  defineProps({
    tenantId: {
      type: [String, Number]
    }
  })

  const emits = defineEmits(['update:tenantId'])

  // loading
  const loading = ref(false)
  // 租户列表
  const tenantList = ref([])
  // 当前租户
  const currentTenant = ref<{ label: string; value: string }>({
    label: '',
    value: ''
  })

  /*
   *@Description: 获取租户列表
   *@MethodAuthor: xiaohong
   *@Date: 2024-10-21 17:16:27
   */
  function getTenantList() {
    loading.value = true
    getTenants()
      .then((res: []) => {
        tenantList.value = res
      })
      .finally(() => {
        loading.value = false
      })
  }

  /*
   *@Description: 选择租户信息
   *@MethodAuthor: xiaohong
   *@Date: 2024-10-21 17:17:20
   */
  function selectTenant({ selectedItems }) {
    currentTenant.value = selectedItems
    emits('update:tenantId', selectedItems.value)
  }

  onMounted(() => {
    getTenantList()
  })
</script>
