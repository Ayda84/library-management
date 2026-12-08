import { Navigate, Route, Routes } from "react-router";
import { Toaster } from "react-hot-toast";
import Home from "./components/Home";
import MyLoans from "./components/MyLoans";
import AdminHome from "./components/admin/AdminHome";
import Trusts from "./components/admin/Trusts";
import ProtectedRoute from "./routes/ProtectedRoute";

export default function App() {
  return (
    <>
      <Toaster position="top-center" toastOptions={{ style: { direction: "rtl" } }} />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route element={<ProtectedRoute role="user" />}>
          <Route path="/my-loans" element={<MyLoans />} />
        </Route>

        <Route element={<ProtectedRoute role="admin" />}>
          <Route path="/admin/AdminHome" element={<AdminHome />} />
          <Route path="/admin/Trusts" element={<Trusts />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}