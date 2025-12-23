import { Routes, Route } from "react-router-dom";

// Layouts
import PublicLayout from "../layouts/PublicLayout";
import BuyerLayout from "../layouts/BuyerLayout";
import AdminLayout from "../layouts/AdminLayout";
import CompanyLayout from "../layouts/CompanyLayout";

// Pages
import Home from "../pages/public/Home";
import Login from "../pages/public/Login";
import Register from "../pages/public/Register";

import Equipments from "../pages/buyer/Equipments";
import Maintainace from "../pages/buyer/Maintainace";
import Transportation from "../pages/buyer/Transportation";
import AllCompanies from "../pages/buyer/AllCompanies";

import MyServices from "../pages/company/MyServices";
import Profile from "../pages/company/Profile";
import Requests from "../pages/company/Requests";
import CompanyProfile from "../pages/company/CompanyProfile";

import AddPosts from "../pages/admin/AddPosts";
import VerifyCompany from "../pages/admin/VerifyCompany";
import AddProducts from "../pages/company/MyProducts";
const AppRoutes = () => {
  return (
    <Routes>
      {/* PUBLIC ROUTES */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
      {/* Buyer (PROTECTED) ROUTES */}
      <Route element={<BuyerLayout />}>
        <Route path="/equipments" element={<Equipments />} />
        <Route path="/maintainance" element={<Maintainace />} />
        <Route path="/transportation" element={<Transportation />} />
        <Route path="/all-companies" element={<AllCompanies />} />
      </Route>
      {/* Company (PROTECTED) ROUTES */}
      <Route element={<CompanyLayout />}>
        <Route path="/my-services" element={<MyServices />} />
        <Route path="/my-profile" element={<Profile />} />
        <Route path="/requests" element={<Requests />} />
        <Route path="/Myproducts" element={<AddProducts/>} />
        <Route path="/my-orders" element={<CompanyProfile />} />
      </Route>
      {/* Admin (PROTECTED) ROUTES */}
      <Route element={<AdminLayout />}>
        <Route path="/add-posts" element={<AddPosts />} />
        <Route path="/verify-company" element={<VerifyCompany />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
