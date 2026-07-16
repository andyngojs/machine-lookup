<script setup>
import { useRouter } from "vue-router";
import { store } from "../store";
import MachineList from "../components/MachineList.vue";
import { onMounted, ref, watch } from "vue";

const router = useRouter();
const searchText = ref("");
const listOfMachines = ref([]);
const machinesListSearched = ref([]);

// Reactively filter machines list when search text or list of machines updates
watch(
  [() => searchText.value, listOfMachines],
  ([newSearchText, newMachines]) => {
    const query = newSearchText.trim().toLowerCase();
    if (!query || query === "") {
      machinesListSearched.value = [];
      return;
    }
    machinesListSearched.value = (newMachines || []).filter((m) => {
      const serialMatch = m.serial_no?.toLowerCase().includes(query);
      const phoneMatch = m.phone?.toLowerCase().includes(query);
      const noteMatch = m.note?.toLowerCase().includes(query);
      return serialMatch || phoneMatch || noteMatch;
    });
  },
  { immediate: true },
);

const handleSelect = (machine) => {
  router.push(`/detail/${machine.serial_no}`);
};

onMounted(async () => {
  listOfMachines.value = await store.fetchHomeMachines();
});
</script>

<template>
  <div class="search-view">
    <div class="header">
      <h2 class="title">Tìm kiếm máy</h2>
      <a-input-search
        v-model:value="searchText"
        placeholder="Nhập số serial, số điện thoại hoặc thông tin khác..."
        enter-button
        size="large"
        allow-clear
        :loading="store.loading"
        class="search-input"
      />
    </div>
    <div class="list-wrapper">
      <div class="list-header" v-if="searchText">
        <h3>
          Kết quả cho "{{ searchText }}" ({{ machinesListSearched.length }})
        </h3>
      </div>
      <MachineList :machines="machinesListSearched" @select="handleSelect" />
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
