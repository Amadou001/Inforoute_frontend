import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/axios";
import type { Dataset } from "../types/dataset";

interface DatasetState {
  data: Dataset[];
  selected: Dataset | null;
  loading: boolean;
  error: string | null;
}

const initialState: DatasetState = {
  data: [],
  selected: null,
  loading: false,
  error: null,
};

/**
 * 🔹 Récupération de tous les datasets
 * GET /api/datasets/
 */
export const fetchDatasets = createAsyncThunk<
  Dataset[],
  string | undefined
>("datasets/fetch", async (search, { rejectWithValue }) => {
  try {
    const response = await api.get("/datasets/", {
      params: search ? { search } : {},
    });
    return response.data;
  } catch {
    return rejectWithValue("Erreur lors du chargement des datasets");
  }
});

/**
 * 🔹 Récupération d’un dataset par ID
 * GET /api/datasets/{id}/
 */
export const fetchDatasetById = createAsyncThunk<
  Dataset,
  number
>("datasets/fetchById", async (id, { rejectWithValue }) => {
  try {
    const response = await api.get(`/dataset/${id}/`);
    return response.data;
  } catch {
    return rejectWithValue("Dataset introuvable");
  }
});

const datasetSlice = createSlice({
  name: "datasets",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ---- LISTE ----
      .addCase(fetchDatasets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDatasets.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchDatasets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // ---- DETAIL ----
      .addCase(fetchDatasetById.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.selected = null;
      })
      .addCase(fetchDatasetById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload;
      })
      .addCase(fetchDatasetById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default datasetSlice.reducer;
