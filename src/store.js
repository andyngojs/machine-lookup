import { reactive } from "vue";
import { fetchMachines } from "./api";
import { getStorageItem, setStorageItem } from "./utils/local-storage";

export const store = reactive({
  homeMachines: [],
  searchedMachines: [],
  loading: false,
  searchText: "",

  async fetchHomeMachines(forceRefresh = false) {
    this.loading = true;

    let cachedMachines = forceRefresh ? null : getStorageItem("homeMachines", []);

    if (cachedMachines && cachedMachines.length > 0) {
      this.homeMachines = cachedMachines;
    } else {
      const machines = await fetchMachines();
      this.homeMachines = machines || [];
      setStorageItem("homeMachines", this.homeMachines);
    }
    this.loading = false;
    return this.homeMachines;
  },

  async fetchSearchMachines(query) {
    this.loading = true;
    this.searchText = query;
    const machines = await fetchMachines(query);
    this.searchedMachines = machines || [];
    this.loading = false;
    return this.searchedMachines;
  },
});
