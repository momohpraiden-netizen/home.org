
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext.jsx";

import Home from "./pages/home.jsx";
import Signup from "./pages/Signup.jsx";
import Login from "./pages/Login.jsx";
import Boy2 from "./pages/Boy2.jsx";
import About from "./pages/about.jsx";
import Houses from "./pages/Houses.jsx";
import SellerRegister from "./pages/SellerRegister.jsx";
import Tearms from "./pages/Tearms.jsx";
import SellerDashboard from "./pages/SellerDashboard.jsx";
import PostHouse from "./pages/PostHouse.jsx";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/boy2" element={<Boy2 />} />
          <Route path="/about" element={<About />} />
          <Route path="/houses" element={<Houses />} />
          <Route path="/sellerregister" element={<SellerRegister />} />
          <Route path="/tearms" element={<Tearms />} />

          {/* SELLER DASHBOARD */}
          <Route path="/seller-dashboard" element={<SellerDashboard />} />

          {/* POST HOUSE PAGE */}
          <Route path="/PostHouse" element={<PostHouse />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
