<script setup>
import { useRouter } from 'vue-router';
import { store } from '../store';
import MachineList from '../components/MachineList.vue';

const router = useRouter();

const onSearch = (value) => {
  store.fetchSearchMachines(value);
};

const handleSelect = (machine) => {
  router.push(`/detail/${machine.serial_no}`);
};
</script>

<template>
  <div class="search-view">
    <div class="header">
      <h2 class="title">Search Machines</h2>
      <a-input-search
        v-model:value="store.searchText"
        placeholder="Enter serial number..."
        enter-button
        size="large"
        @search="onSearch"
        :loading="store.loading"
        class="search-input"
      />
    </div>
    <div class="list-wrapper">
      <div class="list-header" v-if="store.searchText">
        <h3>Results for "{{ store.searchText }}" ({{ store.searchedMachines.length }})</h3>
      </div>
      <MachineList :machines="store.searchedMachines" @select="handleSelect" />
    </div>
  </div>
</template>

<style scoped>
.search-view {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.header {
  padding: 16px;
  background: white;
  z-index: 10;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.title {
  margin-top: 0;
  margin-bottom: 12px;
  font-weight: 700;
  color: #1f1f1f;
  font-size: 20px;
}

.search-input {
  width: 100%;
}

.list-wrapper {
  flex: 1;
  overflow-y: auto;
  background: white;
  display: flex;
  flex-direction: column;
}

.list-header {
  padding: 12px 16px;
  background: #fafafa;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 2;
}

.list-header h3 {
  margin: 0;
  font-size: 14px;
  color: #595959;
  font-weight: 600;
}
</style>
