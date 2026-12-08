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
          {/* MAIN PAGES */}
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/boy2" element={<Boy2 />} />
          <Route path="/about" element={<About />} />
          <Route path="/houses" element={<Houses />} />

          {/* SELLER PAGES */}
          <Route path="/sellerregister" element={<SellerRegister />} />
          <Route path="/tearms" element={<Tearms />} />
          <Route path="/seller-dashboard" element={<SellerDashboard />} />
          <Route path="/PostHouse" element={<PostHouse />} />

          {/* UNKNOWN ROUTES */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
