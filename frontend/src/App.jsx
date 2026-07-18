import { Routes, useLocation, Route } from "react-router-dom";
import "./App.css";
import Header from "./Header";
import Home from "./components/Home";
import Appointment from "./components/Appointment";
import Users from "./components/Admin/Users";
import Calendar from "./components/Admin/Calendar";
import AdminLayout from "./components/Admin/AdminLayout";
import AdminDashboard from "./components/Admin/AdminDashboard";
import AdminAddAppointment from "./components/Admin/AdminAddAppointment";
import AdminAppointment from "./components/Admin/AdminAppointment";
import AddEmployee from "./components/Admin/AddEmployee";
import Employers from "./components/Admin/Employers";
import AdminAddUser from "./components/Admin/AdminAddUser";
import Settings from "./components/Admin/Settings";
import LogIn from "./components/pages/Login";
import UserLayout from "./components/User/UserLayout";
import UserAddNewAppointment from "./components/User/UserAddNewAppointment";
import UserAppointment from "./components/User/UserAppointment";
import UserSettings from "./components/User/userSettings";
function App() {
  const location = useLocation();
  const hideHeader =
    /^(\/admin|\/user)(\/|$)/.test(location.pathname) ||
    location.pathname === "/login" ||
    location.pathname === "/singup";
  return (
    <div className="w-screen h-screen">
      {/* Hide header on admin pages */}
      {!hideHeader && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="Add-Employee" element={<AddEmployee />} />
          <Route path="add-user" element={<AdminAddUser />} />
          <Route path="Employers" element={<Employers />} />
          <Route path="add-appointment" element={<AdminAddAppointment />} />
          <Route path="appointments" element={<AdminAppointment />} />
          <Route path="users" element={<Users />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="/user" element={<UserLayout />}>
          <Route path="add-appointment" element={<UserAddNewAppointment />} />
          <Route path="appointments" element={<UserAppointment />} />
          <Route path="user-settings" element={<UserSettings />} />
        </Route>

        <Route path="/login" element={<LogIn />} />
        <Route path="/appointment" element={<Appointment />} />
      </Routes>
    </div>
  );
}

export default App;
