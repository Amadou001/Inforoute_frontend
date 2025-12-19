import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login.tsx";
import Register from "./pages/Register";
import Home from "./pages/Home";
import DatasetList from "./pages/DatasetList";
import Profile from "./pages/Profile";
import DatasetDetail from "./pages/DatasetDetail";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchCurrentUser } from "./store/authSlice";
import Statistics from "./pages/Statistics";




function App() {
  const dispatch = useDispatch<any>();

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  return (
    <BrowserRouter>
    <Navbar /> 
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/datasets" element={< DatasetList/>}/>
          <Route path="/datasets/:id" element={<DatasetDetail />} />
          <Route path="/stats" element={<Statistics />} />
          <Route path="/profile"  />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
