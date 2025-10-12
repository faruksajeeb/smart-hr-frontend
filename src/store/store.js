import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import permissionReducer from "../features/permission/permissionSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    permission: permissionReducer,
  },
});
