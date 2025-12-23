// import { Navigate, Outlet } from "react-router-dom";
// import {getUserRole} from "../utils/auth"
// const AdminLayout = () => {
//   const token = localStorage.getItem("token");
//   if (!token) {
//     return <Navigate to="/login" replace />;
// }
// if(getUserRole()!=="admin"){
//     return <Navigate to="/" replace />;
//   }

//   return (
//     <>
//       {/* Optional: Add a protected navbar here */}
//       <Outlet />
//     </>
//   );
// };

// export default AdminLayout;
// AdminLayout.jsx
// import { Navigate, Outlet } from "react-router-dom";
// import { getUserRole } from "../utils/auth";
// import Navbar from "./Navbar"; // استيراد شريط التنقل

// const AdminLayout = () => {
//   const token = localStorage.getItem("token");
//   if (!token) {
//     return <Navigate to="/login" replace />;
//   }
//   if (getUserRole() !== "admin") {
//     return <Navigate to="/" replace />;
//   }

//   return (
//     <>
//       <Navbar /> {/* إضافة شريط التنقل هنا  */}
//       <Outlet />
//     </>
//   );
// };

// export default AdminLayout;
// fileName: AdminLayout.jsx
import { Navigate, Outlet } from "react-router-dom";
import { getUserRole } from "../utils/auth";
import Navbar from "./Navbar"; // 1. استيراد شريط التنقل
import Footer from "./Footer";
const AdminLayout = () => {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  if (getUserRole() !== "admin") {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <Navbar /> {/* 2. إضافة شريط تنقل واحد هنا */}
      <Outlet />
      <Footer/>
    </>
  );
};

export default AdminLayout;