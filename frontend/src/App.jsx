import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import RestaurantPage from "./pages/RestaurantPage";
import OrdersPage from "./pages/OrdersPage";
import AdminPage from "./pages/AdminPage";
import ProtectedRoute from "./components/ProtectedRoute";
import { CartProvider } from "./context/CartContext";
import { isAuthenticated } from "./services/authService";
import { resetThemeToLight } from "./services/themeService";

function PublicThemeGuard() {
  const location = useLocation();

  useEffect(() => {
    const isPublicPage =
      location.pathname === "/" || location.pathname === "/register";
    if (isPublicPage || !isAuthenticated()) {
      resetThemeToLight();
    }
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <PublicThemeGuard />
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/home" element={<HomePage />} />
            <Route path="/restaurant/:id" element={<RestaurantPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
