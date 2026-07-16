<script setup>
import { EnvironmentOutlined } from "@ant-design/icons-vue";

const props = defineProps({
  machines: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(['select']);
</script>

<template>
  <a-list
    class="machine-list"
    item-layout="horizontal"
    :data-source="machines"
  >
    <template #renderItem="{ item }">
      <a-list-item class="machine-list-item" @click="emit('select', item)">
        <a-list-item-meta :description="`Serial: ${item.serial}`">
          <template #title>
            <strong>Số Serial: {{ item.serial_no }}</strong>
            <span> - Số điện thoại: {{ item.phone }}</span>
          </template>
          <template #avatar>
            <a-avatar style="background-color: #1677ff">
              <template #icon><EnvironmentOutlined /></template>
            </a-avatar>
          </template>
        </a-list-item-meta>
      </a-list-item>
    </template>
    <template #emptyText>
      <a-empty description="Không tìm thấy máy nào" />
    </template>
  </a-list>
</template>

<style scoped>
.machine-list {
  flex: 1;
}

.machine-list-item {
  padding: 16px;
  cursor: pointer;
  transition: all 0.2s ease;
  border-bottom: 1px solid #f0f0f0 !important;
}

.machine-list-item:hover {
  background-color: #f5f5f5;
}

.machine-list-item:active {
  background-color: #e6f4ff;
}

:deep(.ant-list-item-meta-title) {
  margin-bottom: 4px;
}

:deep(.ant-list-item-meta-description) {
  color: #8c8c8c;
}
</style>
