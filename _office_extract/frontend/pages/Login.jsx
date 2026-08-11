import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate, Link } from "react-router-dom";
import { fetchApi } from "../api/api";
import { toast } from "react-toastify";
import { getRoleFromToken } from "../api/auth";
import astrikLogo from "../assets/astrik.png";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetchApi("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (response.ok) {
        login(data.token);

        const role = getRoleFromToken(data.token) || data.user?.role || "";
                toast.success("Login Successful!");
        navigate(role === "Customer" ? "/quotations" : "/");
      } else {
        setMessage(`Error: ${data.message}`);
      }
    } catch (error) {
      setMessage("Network error or backend is not running.");
    }
  };

  return (
    <div className="container-fluid vh-100 p-0">
      <div className="row g-0 h-100">
        
        <div className="col-12 col-md-6 bg-light d-none d-md-flex flex-column align-items-center p-5 text-center border-end">
          
          <div className="my-auto">
            <h1 className="display-5 fw-bold text-dark mb-0">
              Sales Quotation <br /> Management
            </h1>
          </div>
          
          <div className="mt-500px d-flex flex-column align-items-center pb-4">
            <span className="text-muted fw-semibold mb-2">Powered by</span>
            <img src={astrikLogo} alt="Astrik Logo"
            />
          </div>
        </div>
        <div className="col-12 col-md-6 d-flex flex-column justify-content-center align-items-center bg-white p-4">
          <div className="w-100" style={{ maxWidth: "400px" }}>
            
            <div className="text-center mb-5">
              <h2 className="fw-bold text-primary">Welcome Back</h2>
              <p className="text-muted">Please enter your details to sign in.</p>
            </div>

            {message && (
              <div className="alert alert-danger py-2" role="alert">
                {message}
              </div>
            )}

            <form onSubmit={handleLogin} className="needs-validation">
              <div className="mb-3">
                <label className="form-label fw-semibold">Email Address</label>
                <input
                  type="email"
                  className="form-control form-control-lg"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              
              <div className="mb-4">
                <label className="form-label fw-semibold">Password</label>
                <input
                  type="password"
                  className="form-control form-control-lg"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary btn-lg w-100 fw-bold mb-3">
                Login
              </button>
            </form>

            <div className="text-center mt-3">
              <p className="text-muted">
                If not already a user?{" "}
                <Link to="/register" className="text-decoration-none fw-semibold">
                  Register here
                </Link>
              </p>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;