import api from "../lib/axios";

export const fetchEmployee = async (params = {}) => {
  try {
    const res = await api.get("/employees", { params });
    return res.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

export const getEmployee = async (id) => {
  try {
    const res = await api.get(`/employees/${id}`);
    // Laravel single resource is usually res.data.data
    return res.data?.data ?? res.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

export const getCompanies = async () => {
  try {
    const res = await api.get("/companies");
    return res.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

export const getBranches = async () => {
  try {
    const res = await api.get("/branches");
    return res.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

export const getDivisions = async () => {
  try {
    const res = await api.get("/divisions");
    return res.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

export const getDepartments = async () => {
  try {
    const res = await api.get("/departments");
    return res.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

export const getDesignations = async () => {
  try {
    const res = await api.get("/designations");
    return res.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

export const createEmployee = async (payload) => {
  try {
    const res = await api.post("/employees", payload);
    return res.data?.data ?? res.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

export const updateEmployee = async (id, payload) => {
  try {
    const res = await api.put(`/employees/${id}`, payload);
    return res.data?.data ?? res.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

export const deleteEmployee = async (id) => {
  try {
    const res = await api.delete(`/employees/${id}`);
    return res.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

export const bulkDeleteEmployee = async (ids) => {
  try {
    const res = await api.post("/employees/bulk-delete", { ids });
    return res.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

export const getEmployeeTypes = async () => {
  try {
    const res = await api.get("/employees-types");
    return res.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

export const getActiveEmployee = async () => {
  try {
    const res = await api.get("/active-employees");
    return res.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

export const employeeStatusChange = async (id, newStatus) => {
  try {
    const res = await api.patch(`/employees/${id}/toggle-status`, {
      status: newStatus,
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};


export const employeeImport = async (formData) => {
  try {
    const res = await api.post(`/employees/import`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

export const exportData = async () => {
  try {
    const res = await api.get(`/employees/export`, {
      responseType: "blob", // 👈 important
    });
    return res; // return full response (not res.data)
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};
