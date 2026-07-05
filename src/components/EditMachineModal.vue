<script setup>
import { reactive, watch, ref } from "vue";
import { EnvironmentOutlined } from "@ant-design/icons-vue";
import { message } from "ant-design-vue";
import { submitMachine } from "../api";

const props = defineProps({
  open: {
    type: Boolean,
    required: true,
  },
  machine: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["update:open", "save-success"]);

const loading = ref(false);
const form = reactive({
  phone: "",
  lat: "",
  lng: "",
  note: "",
});

// Watch when modal opens to load machine data
watch(
  () => props.open,
  (newOpen) => {
    if (newOpen && props.machine) {
      form.phone = props.machine.phone || "";
      form.lat = props.machine.lat ? String(props.machine.lat) : "";
      form.lng = props.machine.lng ? String(props.machine.lng) : "";
      form.note = props.machine.note || "";
    }
  },
);

const handleCancel = () => {
  emit("update:open", false);
};

const handleSave = async () => {
  if (!form.phone || !form.lat || !form.lng) {
    message.error("Vui lòng điền đầy đủ thông tin bắt buộc");
    return;
  }

  try {
    loading.value = true;
    const payload = {
      serial_no: props.machine.serial_no,
      phone: form.phone,
      geolocation: `${form.lat};${form.lng}`,
      note: form.note,
      created_at: props.machine.created_at || new Date().toISOString(),
    };

    await submitMachine(payload);
    message.success("Cập nhật thông tin máy thành công");
    // Close modal
    emit("update:open", false);
    // Notify parent of success
    emit("save-success");
  } catch (error) {
    message.error("Lỗi khi cập nhật thông tin máy");
  } finally {
    loading.value = false;
  }
};

const getCurrentLocation = () => {
  if (!navigator.geolocation) {
    message.error("Trình duyệt không hỗ trợ Geolocation");
    return;
  }

  message.loading({ content: "Đang lấy vị trí...", key: "loc" });
  navigator.geolocation.getCurrentPosition(
    (position) => {
      form.lat = position.coords.latitude.toFixed(6);
      form.lng = position.coords.longitude.toFixed(6);
      message.success({
        content: "Đã cập nhật vị trí!",
        key: "loc",
        duration: 2,
      });
    },
    (error) => {
      message.error({
        content: "Không lấy được vị trí",
        key: "loc",
        duration: 2,
      });
    },
  );
};
</script>

<template>
  <a-modal
    :open="open"
    title="Cập nhật thông tin máy"
    @cancel="handleCancel"
    @ok="handleSave"
    :confirm-loading="loading"
    ok-text="Lưu"
    cancel-text="Huỷ"
    destroyOnClose
  >
    <a-form layout="vertical" style="margin-top: 16px">
      <a-form-item label="Phone Number" required>
        <a-input
          v-model:value="form.phone"
          placeholder="Enter phone number"
          size="large"
        />
      </a-form-item>

      <a-form-item label="Location" required>
        <div class="geo-row">
          <a-input
            v-model:value="form.lat"
            placeholder="Latitude"
            size="large"
            style="flex: 1; margin-right: 8px"
          />
          <a-input
            v-model:value="form.lng"
            placeholder="Longitude"
            size="large"
            style="flex: 1"
          />
        </div>
        <a-button
          type="dashed"
          size="middle"
          block
          @click="getCurrentLocation"
          style="margin-top: 8px"
        >
          <template #icon><EnvironmentOutlined /></template>
          Use Current Location
        </a-button>
      </a-form-item>

      <a-form-item label="Note">
        <a-textarea
          v-model:value="form.note"
          placeholder="Optional notes..."
          :rows="3"
        />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<style scoped>
.geo-row {
  display: flex;
  width: 100%;
}
</style>
