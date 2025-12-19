import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import api from "../api/axios";

interface User {
  id: number;
  username: string;
  email?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

//  Lire le token dès le chargement
const tokenFromStorage = localStorage.getItem("token");

const initialState: AuthState = {
  user: null,
  token: tokenFromStorage,
  isAuthenticated: !!tokenFromStorage,
};

/**
 *  Récupération de l'utilisateur courant
 * GET /api/users/me/
 */
export const fetchCurrentUser = createAsyncThunk<
  User,
  void
>("auth/me", async (_, { rejectWithValue }) => {
  try {
    const response = await api.get("/users/me/");
    return response.data;
  } catch {
    return rejectWithValue("Impossible de récupérer l'utilisateur");
  }
});

export const updateProfile = createAsyncThunk<
  User,
  Partial<User>
>("auth/updateProfile", async (data, { rejectWithValue }) => {
  try {
    const response = await api.put("/users/me/", data);
    return response.data;
  } catch {
    return rejectWithValue("Erreur lors de la mise à jour du profil");
  }
});


const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess(
      state,
      action: PayloadAction<{ user: User; token: string }>
    ) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;

      localStorage.setItem("token", action.payload.token);
    },

    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;

      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCurrentUser.fulfilled, (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    });
    builder.addCase(updateProfile.fulfilled, (state, action) => {
      state.user = action.payload;
    });    
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
