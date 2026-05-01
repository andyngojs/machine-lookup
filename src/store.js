import { reactive } from "vue";
import { fetchMachines } from "./api";

export const store = reactive({
  homeMachines: [],
  searchedMachines: [],
  loading: false,
  searchText: "",

  async fetchHomeMachines() {
    this.loading = true;
    const machines = await fetchMachines();
    this.homeMachines = machines || [];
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
  }
});
