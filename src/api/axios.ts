import axios from "axios";
import { store } from "../store";

//const api = axios.create({
 // baseURL: "http://127.0.0.1:8000/api",
//});
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});


api.interceptors.request.use((config) => {
  const token = store.getState().auth.token || localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

export default api;
