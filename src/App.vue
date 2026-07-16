<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { SearchOutlined, EnvironmentOutlined, PlusCircleOutlined } from "@ant-design/icons-vue";

const route = useRoute();
const router = useRouter();

const activeTab = computed(() => {
  if (route.name === 'home') return 'home';
  if (route.name === 'add') return 'add';
  if (route.name === 'search') return 'search';
  return '';
});

const ROUTES_WITHOUT_TAB_BAR = ['detail', 'settings'];
const showBottomTabBar = computed(() => !ROUTES_WITHOUT_TAB_BAR.includes(route.name));

const navigateTo = (tab) => {
  router.push({ name: tab });
};
</script>

<template>
  <div class="mobile-container">
    <!-- Tab Content -->
    <div class="tab-content">
      <router-view />
    </div>

    <!-- Bottom Tab Bar -->
    <div class="bottom-tab-bar" v-if="showBottomTabBar">
      <div 
        class="tab-item" 
        :class="{ active: activeTab === 'home' }"
        @click="navigateTo('home')"
      >
        <EnvironmentOutlined class="tab-icon" />
        <span>Trang chủ</span>
      </div>
      <div 
        class="tab-item" 
        :class="{ active: activeTab === 'add' }"
        @click="navigateTo('add')"
      >
        <PlusCircleOutlined class="tab-icon add-icon" />
        <span class="tab-label">Thêm mới</span>
      </div>
      <div 
        class="tab-item" 
        :class="{ active: activeTab === 'search' }"
        @click="navigateTo('search')"
      >
        <SearchOutlined class="tab-icon" />
        <span>Tìm kiếm</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mobile-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  background-color: #f5f5f5;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  overflow: hidden;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.05);
}

.tab-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
}

.bottom-tab-bar {
  display: flex;
  height: 64px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-top: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 20px 20px 0 0;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.08);
  padding-bottom: env(safe-area-inset-bottom);
  flex-shrink: 0;
  z-index: 100;
  position: relative;
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  color: #8c8c8c;
  cursor: pointer;
  transition: color 0.25s ease;
}

.tab-item.active {
  color: #1677ff;
}

.tab-item.active .tab-icon:not(.add-icon) {
  transform: translateY(-2px);
}

.tab-item:active .tab-icon:not(.add-icon) {
  transform: scale(0.9);
}

.tab-icon {
  font-size: 28px;
  transition: transform 0.2s ease;
}

.add-icon {
  font-size: 30px;
  color: #fff;
  background: linear-gradient(135deg, #4096ff 0%, #1677ff 100%);
  margin-top: -34px;
  padding: 15px;
  border-radius: 50%;
  box-shadow: 0 6px 16px rgba(22, 119, 255, 0.45);
  transition: transform 0.2s ease;
}

.tab-label {
  font-size: 30px;
  font-weight: 500;
  margin-top: 8px;
}

.tab-item:active .add-icon {
  transform: scale(0.92);
}

.tab-item span {
  font-size: 11px;
  font-weight: 500;
}
</style>
