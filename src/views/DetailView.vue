<script setup>
import { computed, onMounted, ref, shallowRef, nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  ArrowLeftOutlined,
  EnvironmentOutlined,
  PhoneOutlined,
} from "@ant-design/icons-vue";
import L from "leaflet";
import { store } from "../store";

const route = useRoute();
const router = useRouter();

const mapContainer = ref(null);
const map = shallowRef(null);

const machine = computed(() => {
  // Search in both Home and Search results
  return [...store.homeMachines, ...store.searchedMachines].find(
    (m) => m.serial_no === route.params.id,
  );
});

const goBack = () => {
  router.back();
};

const initMap = () => {
  if (!machine.value || !machine.value.lat || !machine.value.lng) return;

  if (map.value) map.value.remove();

  map.value = L.map(mapContainer.value, {
    zoomControl: false,
  }).setView([machine.value.lat, machine.value.lng], 15);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
    maxZoom: 25,
  }).addTo(map.value);

  L.marker([machine.value.lat, machine.value.lng])
    .addTo(map.value)
    .bindPopup(`<b>${machine.value.name}</b>`)
    .openPopup();
};

onMounted(async () => {
  await nextTick();

  // If machine not in store, try to fetch it specifically by serial
  if (!machine.value) {
    await store.fetchSearchMachines(route.params.id);
  }

  initMap();

  setTimeout(() => {
    if (map.value) map.value.invalidateSize();
  }, 100);
});
</script>

<template>
  <div class="detail-view">
    <div class="header">
      <div class="back-btn" @click="goBack">
        <ArrowLeftOutlined />
      </div>
      <h2 class="title">Machine Details</h2>
    </div>

    <div v-if="machine" class="content">
      <div class="map-wrapper">
        <div ref="mapContainer" class="map-container"></div>
      </div>

      <div class="info-section">
        <div class="info-card">
          <div class="info-item">
            <div class="label">Serial Number</div>
            <div class="value">{{ machine.serial_no }}</div>
          </div>
          <div class="info-item">
            <div class="label">Phone Number</div>
            <div class="value"><PhoneOutlined /> {{ machine.phone }}</div>
          </div>
          <div class="info-item">
            <div class="label">Location</div>
            <div class="value">
              <EnvironmentOutlined /> {{ machine.geolocation }}
            </div>
          </div>
          <div class="info-item">
            <div class="label">Note</div>
            <div class="value"><EnvironmentOutlined /> {{ machine.note }}</div>
          </div>
        </div>

        <div class="raw-data">
          <h3>Other Information</h3>
          <pre>{{ JSON.stringify(machine, null, 2) }}</pre>
        </div>
      </div>
    </div>
    <div v-else-if="store.loading" class="loading-state">
      <a-skeleton active />
    </div>
    <div v-else class="not-found">
      <div class="error-code">404</div>
      <a-empty :description="`Machine with serial '${route.params.id}' not found`" />
      <a-button type="primary" size="large" @click="goBack" style="margin-top: 24px">
        <template #icon><ArrowLeftOutlined /></template>
        Back to List
      </a-button>
    </div>
  </div>
</template>

<style scoped>
.detail-view {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #f5f5f5;
}

.header {
  display: flex;
  align-items: center;
  padding: 16px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  z-index: 100;
  position: sticky;
  top: 0;
  flex-shrink: 0;
}

.back-btn {
  font-size: 20px;
  margin-right: 16px;
  cursor: pointer;
  color: #1677ff;
}

.title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
}

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.map-wrapper {
  height: 250px;
  width: 100%;
  flex-shrink: 0;
  border-bottom: 1px solid #e8e8e8;
  z-index: 1;
}

.map-container {
  width: 100%;
  height: 100%;
}

.info-section {
  padding: 16px;
}

.info-card {
  background: white;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.info-item {
  margin-bottom: 16px;
}

.info-item:last-child {
  margin-bottom: 0;
}

.label {
  font-size: 12px;
  color: #8c8c8c;
  margin-bottom: 4px;
}

.value {
  font-size: 16px;
  font-weight: 500;
  color: #262626;
  display: flex;
  align-items: center;
  gap: 8px;
}

.raw-data {
  background: white;
  border-radius: 8px;
  padding: 16px;
}

.raw-data h3 {
  font-size: 14px;
  color: #595959;
  margin-bottom: 12px;
}

pre {
  background: #fafafa;
  padding: 12px;
  border-radius: 4px;
  font-size: 12px;
  overflow-x: auto;
}

.loading-state {
  padding: 24px;
}

.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
  padding: 32px;
  background: white;
}

.error-code {
  font-size: 80px;
  font-weight: 800;
  color: #f0f2f5;
  line-height: 1;
  margin-bottom: -20px;
}
</style>
