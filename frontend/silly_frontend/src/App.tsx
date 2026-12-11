import { Route, Routes } from "react-router";

import NotFound from "./pages/errors/404.tsx"
import RegisterScreen from "./pages/register.tsx"
import HomePage from "./pages/home.tsx";
import LoginScreen from "./pages/login.tsx";
import { PrivateRoute } from "./components/ui/privateRoute.tsx";
import Dashboard from "./pages/dashboard.tsx";
import Unauthorized from "./pages/errors/401.tsx";
import AdminDashboard from "./pages/adminPages/adminDashboard.tsx";
import AdminUsersPage from "./pages/adminPages/adminUsers.tsx";
import AdminQuotesPage from "./pages/adminPages/adminQuotes.tsx";
import MyAccountPage from "./pages/myaccount.tsx";

export default function App(){
  return (
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/register" element={<RegisterScreen/>}/>
      <Route path="/login" element={<LoginScreen/>}/>

      <Route path="/unauthorized" element={<Unauthorized/>}/>
      <Route path="*" element={<NotFound/>}/>

      <Route element={<PrivateRoute/>}>
        <Route path="/myAccount" element={<MyAccountPage/>}/>
      </Route>

      <Route element={<PrivateRoute allowedRoles={["member","admin"]}/>}>
        <Route path="/dashboard" element={<Dashboard/>}/>
      </Route>

      <Route element={<PrivateRoute allowedRoles={["admin"]}/>}>
        <Route path="/admin_dashboard" element={<AdminDashboard/>}/>
        <Route path="/admin_dashboard/users" element={<AdminUsersPage/>}/>
        <Route path="/admin_dashboard/quotes" element={<AdminQuotesPage/>}/>
      </Route>
    </Routes>
  )
}