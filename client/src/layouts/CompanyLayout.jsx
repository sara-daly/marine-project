
// import { Navigate, Outlet } from "react-router-dom";
// import {getUserRole} from "../utils/auth"
// const CompanyLayout = () => {
//   const token = localStorage.getItem("token");
//   if (!token) {
//     return <Navigate to="/login" replace />;
// }
// if(getUserRole()!=="company"){
//     return <Navigate to="/" replace />;
//   }
//   return (
//     <>
//       {/* Optional: Add a protected navbar here */}
//       <Outlet />
//     </>
//   );
// };

// export default CompanyLayout;
// fileName: CompanyLayout.jsx
// fileName: CompanyLayout.jsx
import { Navigate, Outlet } from "react-router-dom";
import {getUserRole} from "../utils/auth"
import Navbar from "./Navbar"; // 1. استيراد Navbar
import Footer from "./Footer";
const CompanyLayout = () => {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
}
if(getUserRole()!=="company"){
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

export default CompanyLayout;