import { Routes, Route } from "react-router-dom";
import DashboardLayout from "./Layouts/DashboardLayout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import AuthLayout from "./Layouts/AuthLayout.jsx";
import LogIn from "./pages/LogIn.jsx";
import SignUp from "./pages/SignUp.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import ConfirmPassword from "./pages/ConfirmationPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {
  return (
    <Routes>
      {/* Protected Dashboard */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="admin" element={<AdminPage />} />
        </Route>
      </Route>

      {/* Auth Pages */}
      <Route path="/auth" element={<AuthLayout />}>
        <Route path="login" element={<LogIn />} />
        <Route path="signup" element={<SignUp />} />
        <Route path="reset-password" element={<ResetPassword />} />
        <Route path="confirm-password" element={<ConfirmPassword />} />
      </Route>
    </Routes>
  );
}

export default App;
