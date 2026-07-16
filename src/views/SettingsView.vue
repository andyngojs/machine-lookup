<script setup>
import { useRouter } from "vue-router";
import { message } from "ant-design-vue";
import { ArrowLeftOutlined, ReloadOutlined } from "@ant-design/icons-vue";
import { store } from "../store";
import { APP_VERSION } from "../config/version";

const router = useRouter();

const goBack = () => {
  router.back();
};

const handleFetchData = async () => {
  try {
    await store.fetchHomeMachines(true);
    message.success("Đã tải dữ liệu mới nhất");
  } catch (error) {
    message.error("Tải dữ liệu thất bại. Vui lòng thử lại.");
  }
};
</script>

<template>
  <div class="settings-view">
    <div class="header">
      <div class="header-left">
        <div class="back-btn" @click="goBack">
          <ArrowLeftOutlined />
        </div>
        <h2 class="title">Cài đặt</h2>
      </div>
    </div>

    <div class="content">
      <div class="section">
        <h3 class="section-title">Dữ liệu</h3>
        <div class="section-card">
          <div class="row">
            <div class="row-text">
              <div class="row-label">Tải dữ liệu mới</div>
              <div class="row-desc">Đồng bộ danh sách máy mới nhất từ server</div>
            </div>
            <a-button
              type="primary"
              :loading="store.loading"
              @click="handleFetchData"
            >
              <template #icon><ReloadOutlined /></template>
              Tải mới
            </a-button>
          </div>
        </div>
      </div>

      <div class="section">
        <h3 class="section-title">Thông tin ứng dụng</h3>
        <div class="section-card">
          <div class="row">
            <div class="row-text">
              <div class="row-label">Phiên bản</div>
            </div>
            <div class="version-value">{{ APP_VERSION }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.settings-view {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #f5f5f5;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  z-index: 100;
  position: sticky;
  top: 0;
  flex-shrink: 0;
}

.header-left {
  display: flex;
  align-items: center;
}

.back-btn {
  font-size: 20px;
  margin-right: 16px;
  cursor: pointer;
  color: #1677ff;
  display: flex;
  align-items: center;
}

.title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
}

.content {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
}

.section {
  margin-bottom: 20px;
}

.section-title {
  font-size: 13px;
  font-weight: 600;
  color: #8c8c8c;
  margin: 0 0 8px 4px;
  text-transform: uppercase;
}

.section-card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  padding: 16px;
}

.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.row-text {
  flex: 1;
}

.row-label {
  font-size: 16px;
  font-weight: 500;
  color: #262626;
}

.row-desc {
  font-size: 13px;
  color: #8c8c8c;
  margin-top: 2px;
}

.version-value {
  font-size: 15px;
  font-weight: 600;
  color: #595959;
}
</style>
