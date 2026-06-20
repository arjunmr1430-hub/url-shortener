import { Route, Routes, Navigate } from "react-router-dom";
import { Home } from "../../modules/user/pages/Home";
import { Login } from "../../modules/user/pages/Login";
import Register from "../../modules/user/pages/Register";
import { UrlShort } from "../../modules/urlshortener/pages/UrlShort";

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
};

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route 
        path="/url-shortener" 
        element={
          <ProtectedRoute>
            <UrlShort />
          </ProtectedRoute>
        } 
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};
