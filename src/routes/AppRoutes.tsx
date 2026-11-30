import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

import Login from "../components/common/Login";
import DashboardPage from "../pages/DashboardPage";
import CustomerPage from "../pages/CustomerPage";
import TrainingPage from "../pages/TrainingPage";
import CalendarPage from "../pages/CalendarPage";
import InboxPage from "../pages/InboxPage";
import ProfilePage from "../pages/ProfilePage";

export default function AppRoutes() {
  const isLoggedIn =
    sessionStorage.getItem(
      "sessionToken"
    ) !== null;

  return (
    <BrowserRouter>
      <Routes>

        {/* Login Page - redirect to dashboard if already logged in */}

        <Route
          path="/"
          element={
            isLoggedIn ? (
              <Navigate
                to="/dashboard"
                replace
              />
            ) : (
              <Login />
            )
          }
        />

        <Route
          path="/login"
          element={
            isLoggedIn ? (
              <Navigate
                to="/dashboard"
                replace
              />
            ) : (
              <Login />
            )
          }
        />

        {/* Pages with Sidebar - Protected */}

        <Route element={<MainLayout />}>

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute
                element={
                  <DashboardPage />
                }
              />
            }
          />

          <Route
            path="/customers"
            element={
              <ProtectedRoute
                element={
                  <CustomerPage />
                }
              />
            }
          />

          <Route
            path="/trainings"
            element={
              <ProtectedRoute
                element={
                  <TrainingPage />
                }
              />
            }
          />

          <Route
            path="/calendar"
            element={
              <ProtectedRoute
                element={
                  <CalendarPage />
                }
              />
            }
          />

          <Route
            path="/inbox"
            element={
              <ProtectedRoute
                element={
                  <InboxPage />
                }
              />
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute
                element={
                  <ProfilePage />
                }
              />
            }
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