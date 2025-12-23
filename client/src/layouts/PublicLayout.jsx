// import { Outlet } from "react-router-dom";

// const PublicLayout = () => {
//   return (
//     <>
//       {/* Optional: Add a public navbar here */}
//       <Outlet />
//     </>
//   );
// };

// export default PublicLayout;
// fileName: PublicLayout.jsx
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
const PublicLayout = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
         <main className="flex-grow-1"> 
        <Outlet />
      </main>

     
      <Footer />
    </div>
  );
};

export default PublicLayout;
