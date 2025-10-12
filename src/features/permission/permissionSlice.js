import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getMe } from "../../services/appService";
import Swal from "sweetalert2";

// Async thunk to fetch permissions
export const fetchPermissions = createAsyncThunk(
  "permission/fetchPermissions",
  async (_, { rejectWithValue }) => {
    try {
      const me = await getMe();
      return me.permissions || [];
    } catch (err) {
      Swal.fire("Error", err.message || "Failed to load permission", "error");
      return rejectWithValue(err.message);
    }
  }
);

const permissionSlice = createSlice({
    name: "permission",
    initialState: {
        permissions: [],
        loading: false,
        loaded: false,
        error: null,
    },
    reducers: {
        clearPermissions: (state) => {
            state.permissions = [];
        },
    },
    extraReducers: (builder) => {
        builder
        .addCase(fetchPermissions.pending, (state) => {
            state.loading = true;
        })
        .addCase(fetchPermissions.fulfilled, (state, action) => {
            state.loading = false;
            state.loaded = true;
            state.permissions = action.payload;
        })
        .addCase(fetchPermissions.rejected, (state, action) => {
            state.loading = false;
            state.loaded = true;
            state.error = action.payload;
        });
    },
});

export const { clearPermissions } = permissionSlice.actions;
export default permissionSlice.reducer;
