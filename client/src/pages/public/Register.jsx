import { useState } from "react";
import { registerUser } from "../../services/authService";
import { saveToken, decodeToken } from "../../utils/auth";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "react-bootstrap";
import "../../style/login.css"

function Register({ onClose, onSwitchToLogin }) {
  const [fullName, setFullName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const navigate = useNavigate();

  const register = async (e) => {
    e.preventDefault();
    try {
      const data = await registerUser({
        fullName,
        userEmail,
        password,
        phoneNumber,
        role,
      });

      // 1️⃣ Save the token
      saveToken(data.token);
      // 2️⃣ Decode the token
      const payload = decodeToken();
      const userRole = payload.role;

      // 3️⃣ Redirect based on role
     if (userRole === "admin") navigate("/add-posts");
            else if (userRole === "company") navigate("/my-services");
            else if (userRole === "buyer") navigate("/equipments");
            else navigate("/login"); 

        } catch (err) {
            alert(err.response?.data?.error || "Registration failed");
            console.log(err.message);
        }
    };


  return (
   
    // <div className="modal-overlay" onClick={handleOverlayClick}>
      <div >
        <h2 className="register-title mb-3">Register</h2>
        <form onSubmit={register} className="form">
          <div className="mb-3">
          <input
            type="text"
             className="form-control"
            name="fullName"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          /></div>
          <div className="mb-3">
          <input
            type="email"
             className="form-control"
            name="userEmail"
            placeholder="Email"
            value={userEmail}
            onChange={(e) => setUserEmail(e.target.value)}
            required
          /></div>
          <div className="mb-3">
          <input
            type="password"
             className="form-control"
            name="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          /></div>
          <div className="mb-3">
          <input
            type="number"
             className="form-control"
            name="phoneNumber"
            placeholder="Phone Number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            required
          /></div>
          
          <div className="mb-3">
          <select className="select form-control "
            name="role"
            
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          >
            <option value="">Select role</option>
            <option value="company">Company</option>
            <option value="buyer">Buyer</option>
          </select></div>

          {/* <button type="submit">Register</button> */}
           <Button variant="primary" type="submit" className="submit" style={{backgroundColor: "#465C88"}}>
                              Register
                          </Button>
        </form>

        <p className="mt-3">Do you have an account?{" "}
        {/* <Link to="/login">login</Link> */}
         <span onClick={onSwitchToLogin} className="submit"> 
                    Log In
                </span>
        </p>
      </div>
    // </div>
  );
}

export default Register;
