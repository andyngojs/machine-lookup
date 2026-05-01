<script setup>
import { onMounted, ref, shallowRef, nextTick } from 'vue';
import { useRouter } from 'vue-router';
import L from 'leaflet';
import MachineList from '../components/MachineList.vue';
import { store } from '../store';

const router = useRouter();
const mapContainer = ref(null);
const map = shallowRef(null);
let markers = [];

const initMap = () => {
  if (map.value) map.value.remove();
  map.value = L.map(mapContainer.value).setView([37.7749, -122.4194], 12);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
    maxZoom: 19,
  }).addTo(map.value);
};

const updateMarkers = () => {
  if (!map.value) return;
  markers.forEach((m) => map.value.removeLayer(m));
  markers = [];

  store.homeMachines.forEach((machine) => {
    if (machine.lat && machine.lng) {
      const marker = L.marker([machine.lat, machine.lng]).addTo(map.value);
      marker.bindPopup(`<b>${machine.name}</b><br>Serial: ${machine.serial}`);
      markers.push(marker);
    }
  });

  if (markers.length > 0) {
    const group = new L.featureGroup(markers);
    map.value.fitBounds(group.getBounds().pad(0.5));
  }
};

const handleSelect = (machine) => {
  router.push(`/detail/${machine.serial_no}`);
};

onMounted(async () => {
  await nextTick();
  initMap();
  if (store.homeMachines.length === 0) {
    await store.fetchHomeMachines();
  }
  updateMarkers();
  
  setTimeout(() => {
    if (map.value) map.value.invalidateSize();
  }, 100);
});
</script>

<template>
  <div class="home-view">
    <div class="map-wrapper">
      <div ref="mapContainer" class="map-container"></div>
    </div>
    <div class="list-wrapper">
      <div class="list-header">
        <h3>All Machines ({{ store.homeMachines.length }})</h3>
      </div>
      <div v-if="store.loading && store.homeMachines.length === 0" class="loading-state">
        <a-skeleton active />
      </div>
      <MachineList v-else :machines="store.homeMachines" @select="handleSelect" />
    </div>
  </div>
</template>

<style scoped>
.home-view {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.map-wrapper {
  height: 40vh;
  flex-shrink: 0;
  position: relative;
  border-bottom: 1px solid #e8e8e8;
  background: #e6e6e6;
}

.map-container {
  width: 100%;
  height: 100%;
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

.loading-state {
  padding: 20px;
}
</style>
