import { useAuth } from "@/contexts/AuthContext";
import { Navigate, Outlet, useLocation } from "react-router";
  
interface sp {
  allowedRoles?: string[]
}

export function PrivateRoute({allowedRoles}:sp){
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if(isLoading){
    return <div>Loading Authentication Status...</div>
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if(allowedRoles && !allowedRoles.includes(user.role)){
    return <Navigate to="/unauthorized" replace />
  }

  return <Outlet />
}