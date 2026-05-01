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
    <div class="bottom-tab-bar" v-if="route.name !== 'detail'">
      <div 
        class="tab-item" 
        :class="{ active: activeTab === 'home' }"
        @click="navigateTo('home')"
      >
        <EnvironmentOutlined class="tab-icon" />
        <span>Home</span>
      </div>
      <div 
        class="tab-item" 
        :class="{ active: activeTab === 'add' }"
        @click="navigateTo('add')"
      >
        <PlusCircleOutlined class="tab-icon add-icon" />
        <span>Add</span>
      </div>
      <div 
        class="tab-item" 
        :class="{ active: activeTab === 'search' }"
        @click="navigateTo('search')"
      >
        <SearchOutlined class="tab-icon" />
        <span>Search</span>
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
  height: 70px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  padding-bottom: env(safe-area-inset-bottom);
  flex-shrink: 0;
  z-index: 100;
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #8c8c8c;
  cursor: pointer;
  transition: all 0.3s;
}

.tab-item.active {
  color: #1677ff;
}

.tab-item.active .tab-icon {
  transform: scale(1.1);
}

.tab-icon {
  font-size: 22px;
  margin-bottom: 4px;
  transition: transform 0.2s ease;
}

.add-icon {
  font-size: 32px;
  color: #1677ff;
  margin-top: -12px;
  background: white;
  border-radius: 50%;
  padding: 4px;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
}

.tab-item span {
  font-size: 11px;
  font-weight: 500;
}
</style>
