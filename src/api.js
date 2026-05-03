const BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

export const apiClient = async (endpoint, options = {}) => {
  const defaultHeaders = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, config);

    if (!response.ok) {
      let errorMessage = `API request failed with status ${response.status}`;
      try {
        const errorData = await response.json();
        if (errorData.message) errorMessage = errorData.message;
      } catch (e) {
        // Response wasn't JSON
      }
      throw new Error(errorMessage);
    }

    if (response.status === 204) return null;
    return await response.json();
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error);
    throw error;
  }
};

export const api = {
  get: (endpoint, options = {}) =>
    apiClient(endpoint, { ...options, method: "GET" }),
  post: (endpoint, data, options = {}) =>
    apiClient(endpoint, {
      ...options,
      method: "POST",
      body: JSON.stringify(data),
    }),
  put: (endpoint, data, options = {}) =>
    apiClient(endpoint, {
      ...options,
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (endpoint, options = {}) =>
    apiClient(endpoint, { ...options, method: "DELETE" }),
};

export const MachineService = {
  getMachines: (query = "") => {
    const params = new URLSearchParams();
    if (query) params.append("search", query);
    const queryString = params.toString() ? `?${params.toString()}` : "";
    return api.get(`${queryString}`, {
      method: "GET",
      mode: "cors",
    });
  },
};

const SCRIPT_URL = import.meta.env.VITE_SCRIPT_URL;

export const fetchMachines = async (query = "") => {
  try {
    const response = await fetch(`${SCRIPT_URL}?serial=${query}`, {
      method: "GET",
      mode: "cors",
    });
    const result = (await response.json()) ?? [];

    return (
      result.data?.map((item, index) => {
        const geo = item.geolocation || "0;0";
        return {
          ...item,
          lat: parseFloat(geo.split(";")[0]),
          lng: parseFloat(geo.split(";")[1]),
          key: index,
          name: item.serial_no,
          serial: item.serial_no,
        };
      }) || []
    );
  } catch (error) {
    console.error("Failed to fetch machines:", error);
    message.error("Failed to load machines from server.");
  }
};

export const submitMachine = async (machineData) => {
  try {
    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors", // Google Apps Script POST usually requires no-cors
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({...machineData, action: "ADD"}),
    });
    // With no-cors, we can't read the response, but it's a common way to submit to GAS
    return true
  } catch (error) {
    console.error("Failed to submit machine:", error);
    throw error;
  }
};

export const deleteMachine = async (machineSerial) => {
  try {
    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors", // Google Apps Script POST usually requires no-cors
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({serial_no: machineSerial, action: "DELETE"}),
    });
    // With no-cors, we can't read the response, but it's a common way to submit to GAS
    return true; 
  } catch (error) {
    console.error("Failed to submit machine:", error);
    throw error;
  }
};
