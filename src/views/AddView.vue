<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { message } from 'ant-design-vue';
import { SaveOutlined, EnvironmentOutlined } from '@ant-design/icons-vue';

import { submitMachine } from '../api';
import { store } from '../store';

const router = useRouter();
const loading = ref(false);

const form = reactive({
  serial: '',
  phone: '',
  lat: '',
  lng: '',
  note: ''
});

const handleSubmit = async () => {
  if (!form.serial || !form.phone || !form.lat || !form.lng) {
    message.error('Vui lòng điền đầy đủ thông tin bắt buộc');
    return;
  }

  loading.value = true;
  try {
    const payload = {
      serial_no: form.serial,
      phone: form.phone,
      geolocation: `${form.lat};${form.lng}`,
      note: form.note,
      created_at: new Date().toISOString()
    };

    await submitMachine(payload);

    message.success('Dữ liệu máy đã được gửi lên bảng!');
    // Fetch fresh machine data and update cachedMachines in localStorage
    await store.fetchHomeMachines(true);
    
    router.push({ name: 'home' });
  } catch (error) {
    message.error('Có lỗi xảy ra khi gửi dữ liệu máy. Vui lòng thử lại.');
  } finally {
    loading.value = false;
  }
};

const getCurrentLocation = () => {
  if (!navigator.geolocation) {
    message.error('Trình duyệt của bạn không hỗ trợ Geolocation API');
    return;
  }

  message.loading({ content: 'Đang lấy vị trí...', key: 'loc' });
  navigator.geolocation.getCurrentPosition(
    (position) => {
      form.lat = position.coords.latitude.toFixed(6);
      form.lng = position.coords.longitude.toFixed(6);
      message.success({ content: 'Vị trí đã được cập nhật!', key: 'loc', duration: 2 });
    },
    (error) => {
      message.error({ content: 'Lấy vị trí thất bại', key: 'loc', duration: 2 });
    }
  );
};
</script>

<template>
  <div class="add-view">
    <div class="header">
      <h2 class="title">Thêm Máy Mới</h2>
    </div>

    <div class="content">
      <div class="form-card">
        <a-form layout="vertical">
          <a-form-item label="Số Serial" required>
            <a-input v-model:value="form.serial" placeholder="Nhập số serial" size="large" />
          </a-form-item>

          <a-form-item label="Số điện thoại" required>
            <a-input v-model:value="form.phone" placeholder="Nhập số điện thoại" size="large" />
          </a-form-item>

          <div class="geo-row">
            <a-form-item label="Latitude" required style="flex: 1">
              <a-input v-model:value="form.lat" placeholder="0.0000" size="large" />
            </a-form-item>
            <a-form-item label="Longitude" required style="flex: 1; margin-left: 12px">
              <a-input v-model:value="form.lng" placeholder="0.0000" size="large" />
            </a-form-item>
          </div>

          <a-button type="dashed" block @click="getCurrentLocation" style="margin-bottom: 24px">
            <template #icon><EnvironmentOutlined /></template>
            Sử dụng vị trí hiện tại
          </a-button>

          <a-form-item label="Ghi chú">
            <a-textarea v-model:value="form.note" placeholder="Ghi chú tùy chọn..." :rows="4" />
          </a-form-item>

          <a-button type="primary" block size="large" :loading="loading" @click="handleSubmit" style="margin-top: 12px">
            <template #icon><SaveOutlined /></template>
            Lưu Máy
          </a-button>
        </a-form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.add-view {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #f5f5f5;
}

.header {
  padding: 16px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  z-index: 10;
}

.title {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: #1f1f1f;
}

.content {
  padding: 16px;
  flex: 1;
  overflow-y: auto;
}

.form-card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.geo-row {
  display: flex;
  justify-content: space-between;
}

:deep(.ant-form-item) {
  margin-bottom: 16px;
}

:deep(.ant-form-item-label > label) {
  font-weight: 600;
  color: #595959;
}
</style>
