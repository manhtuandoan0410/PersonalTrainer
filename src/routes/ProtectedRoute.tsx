import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  element: React.ReactNode;
}

export default function ProtectedRoute({
  element,
}: ProtectedRouteProps) {
  const sessionToken =
    sessionStorage.getItem(
      "sessionToken"
    );

  if (!sessionToken) {
    return (
      <Navigate to="/login" replace />
    );
  }

  return element;
}
