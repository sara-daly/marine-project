import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
// import { Navbar } from "react-bootstrap";
// import Navbar from "./layouts/Navbar";
// import Footer from "./layouts/Footer";  
function App() {
  return (
    <BrowserRouter>
    {/* <Navbar/> */}
    
      <AppRoutes />
     {/* <Footer /> */}
    </BrowserRouter>
  );
}

export default App;
