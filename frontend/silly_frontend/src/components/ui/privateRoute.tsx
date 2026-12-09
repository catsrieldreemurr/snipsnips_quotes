import { useAuth } from "@/contexts/AuthContext";
import { Navigate, Outlet, useLocation } from "react-router";

export function PrivateRoute(){
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if(isLoading){
    return <div>Loading Authentication Status...</div>
  }

  return user ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace state={{from: location}}></Navigate>
  )
}