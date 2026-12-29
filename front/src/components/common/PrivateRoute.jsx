import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../context/AuthContext";

export function PrivateRoute() {
  const { user, check } = useAuth();

  if (check) {
    return <p>로그인 상태를 확인 중입니다.</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
