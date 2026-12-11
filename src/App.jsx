import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Book from "./pages/Book";
import Queue from "./pages/Queue";
import History from "./pages/History";
import Staff from "./pages/Staff";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StaffGate from "./components/StaffGate";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Navigate to="/book" replace />} />
          <Route path="/book" element={<Book />} />
          <Route path="/queue" element={<Queue />} />
          <Route path="/history" element={<History />} />
          <Route
            path="/staff"
            element={
              <StaffGate>
                <Staff />
              </StaffGate>
            }
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}