import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { userContext } from "../context/userContext";

export default function ProtectedRoute() {
  const { isLogin, loading } = useContext(userContext);

  if (loading) return null;

  return isLogin ? <Outlet /> : <Navigate to="/login" replace />;
}
