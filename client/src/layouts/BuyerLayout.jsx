
// import { Navigate, Outlet } from "react-router-dom";
// import {getUserRole} from "../utils/auth"
// const BuyerLayout = () => {
//   const token = localStorage.getItem("token");

//   if (!token) {
//     return <Navigate to="/login" replace />;
// }
// if(getUserRole()!=="buyer"){
//     return <Navigate to="/" replace />;
//   }
//   return (
//     <>
//       {/* Optional: Add a protected navbar here */}
//       <Outlet />
//     </>
//   );
// };

// export default BuyerLayout;
// fileName: BuyerLayout.jsx
import { Navigate, Outlet } from "react-router-dom";
import {getUserRole} from "../utils/auth"
import Navbar from "./Navbar"; // 1. استيراد Navbar
import Footer from "./Footer";
const BuyerLayout = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
}
if(getUserRole()!=="buyer"){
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

export default BuyerLayout;