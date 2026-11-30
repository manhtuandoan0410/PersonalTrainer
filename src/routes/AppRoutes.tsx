import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";

import Login from "../components/common/Login";
import DashboardPage from "../pages/DashboardPage";
import CustomerPage from "../pages/CustomerPage";
import TrainingPage from "../pages/TrainingPage";
import CalendarPage from "../pages/CalendarPage";
import InboxPage from "../pages/InboxPage";
import ProfilePage from "../pages/ProfilePage";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login Page */}

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        {/* Pages with Sidebar */}

        <Route element={<MainLayout />}>

          <Route
            path="/dashboard"
            element={<DashboardPage />}
          />

          <Route
            path="/customers"
            element={<CustomerPage />}
          />

          <Route
            path="/trainings"
            element={<TrainingPage />}
          />

          <Route
            path="/calendar"
            element={<CalendarPage />}
          />

          <Route
            path="/inbox"
            element={<InboxPage />}
          />

          <Route
            path="/profile"
            element={<ProfilePage />}
          />

        </Route>

        {/* Unknown routes */}

        <Route
          path="*"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}