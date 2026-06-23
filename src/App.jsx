import {
 BrowserRouter,
 Routes,
 Route
} from "react-router-dom";

import Login from "./pages/auth/Login";
import Profile from "./pages/dashboard/Profile";
import StaffList from "./pages/staff/StaffList";

import ProtectedRoute from "./routes/ProtectedRoute";
import DashboardLayout from "./layouts/DashboardLayout";

export default function App() {
 return (
  <BrowserRouter>
   <Routes>

    <Route
      path="/login"
      element={<Login />}
    />

    <Route
      path="/"
      element={
        <ProtectedRoute>
          <DashboardLayout />
        </ProtectedRoute>
      }
    >
      <Route
        index
        element={<Profile />}
      />

      <Route
        path="profile"
        element={<Profile />}
      />

      <Route
        path="staff"
        element={<StaffList />}
      />

    </Route>

   </Routes>
  </BrowserRouter>
 );
}