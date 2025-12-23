import { useState } from "react";
import axios from "axios";
import { saveToken, decodeToken } from "../../utils/auth";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "react-bootstrap"; 
import "../../style/login.css";
// استقبال خاصيتين: onLoginSuccess لإغلاق Offcanvas، و onSwitchToRegister للتبديل إلى Register
const LoginForm = ({ onLoginSuccess, onSwitchToRegister }) => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        console.log("we tried to login");
        try {
            const { data } = await axios.post("http://localhost:4000/auth/login", {
                userEmail: email,
                password,
            });

            // 1️⃣ Save the token
            saveToken(data.token);

            // 2️⃣ Decode the token
            const payload = decodeToken();
            const role = payload.role;

            // 3️⃣ استدعاء دالة الإغلاق عند النجاح
            onLoginSuccess(); 

            // 4️⃣ Redirect based on role
            if (role === "admin") navigate("/add-posts");
            else if (role === "company") navigate("/my-services");
            else if (role === "buyer") navigate("/equipments");
            else navigate("/login"); 

        } catch (error) {
            console.error("Login error:", error);
            alert("Invalid credentials");
            setPassword("");
        }
    };

    return (
        <div className="login-form-content ">
            <h2 className="login-title mb-3">Log In</h2>
            <form onSubmit={handleLogin} className="form">
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                        type="email"
                        className="form-control"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <Button variant="primary" type="submit" className="submit" style={{backgroundColor: "#465C88"}}>
                    Sign In
                </Button>
            </form>

            <p className="mt-3">
                Don't have an account?{" "}
            
                <span onClick={onSwitchToRegister} className="submit"> 
                    Register here
                </span>
            </p>
        </div>
    );
};

export default LoginForm;
