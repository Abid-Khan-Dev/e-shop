
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Layout from "./components/Layout";
import PublicRoutes from "./components/PublicRoutes";
import Product from "./pages/Product";
import ProtectedRoutes from "./components/ProtectedRoutes";
import Categories from "./pages/Catagory";

function App() {
  return (
    <Routes>
      <Route element={<PublicRoutes />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>

      <Route element={<ProtectedRoutes />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/product" />} />
          <Route path="/product" element={<Product />} />
          <Route path="/Categories" element={<Categories />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
