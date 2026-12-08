import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import { ROLE_HOME } from "./data/mock.js";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Login from "./pages/Login.jsx";
import ComingSoon from "./pages/ComingSoon.jsx";
import ParentLayout from "./pages/parent/ParentLayout.jsx";
import ParentDashboard from "./pages/parent/ParentDashboard.jsx";
import VetDashboard, { VetLayout } from "./pages/vet/VetDashboard.jsx";
import AdminDashboard, { AdminLayout } from "./pages/admin/AdminDashboard.jsx";

export default function App() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Navigate to={user ? ROLE_HOME[user.role] : "/login"} replace />} />

      <Route path="/parent" element={<ProtectedRoute role="parent"><ParentLayout /></ProtectedRoute>}>
        <Route index element={<ParentDashboard />} />
        <Route path="*" element={<ComingSoon />} />
      </Route>
      <Route path="/vet" element={<ProtectedRoute role="vet"><VetLayout /></ProtectedRoute>}>
        <Route index element={<VetDashboard />} />
        <Route path="*" element={<ComingSoon />} />
      </Route>
      <Route path="/admin" element={<ProtectedRoute role="admin"><AdminLayout /></ProtectedRoute>}>
        <Route index element={<AdminDashboard />} />
        <Route path="*" element={<ComingSoon />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
