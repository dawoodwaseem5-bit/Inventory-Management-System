import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate, Link } from "react-router-dom";
import { fetchApi } from "../api/api";
import astrikLogo from "../assets/astrik.png";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!/^[a-zA-Z0-9_]{3,15}$/.test(username)) {
      return setMessage("Username must be 3-15 characters (letters, numbers, underscore only).");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return setMessage("Please enter a valid email address.");
    }
    if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password)) {
      return setMessage("Password must be at least 8 characters and include a letter and a number.");
    }
    if (!company.trim()) {
      return setMessage("Company is required.");
    }
    if (!address.trim()) {
      return setMessage("Address is required.");
    }

    try {
      const response = await fetchApi("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          username,
          email,
          password,
          company: company.trim(),
          address: address.trim(),
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setMessage("Registration successful! Redirecting to login...");
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setMessage(`Error: ${data.message}`);
      }
    } catch (error) {
      setMessage("Network error or backend is not running.");
    }
  };

  const isSuccess = message.includes("successful");

  return (
    <div className="container-fluid vh-100 p-0">
      <div className="row g-0 h-100">
        <div className="col-12 col-md-6 bg-light d-none d-md-flex flex-column align-items-center p-5 text-center border-end">
          <div className="my-auto">
            <h1 className="display-5 fw-bold text-dark mb-0">
              Sales Quotation <br /> Management
            </h1>
          </div>
          
          <div className="mt-auto d-flex flex-column align-items-center pb-4">
            <span className="text-muted fw-semibold mb-2">Powered by</span>
            <img 
              src={astrikLogo} 
              alt="Astrik Logo"
            />
          </div>
        </div>

        <div className="col-12 col-md-6 d-flex flex-column bg-white p-4 overflow-auto">
          <div className="w-100 m-auto" style={{ maxWidth: "450px" }}>
            
            <div className="text-center mb-4">
              <h2 className="fw-bold text-primary">Create an Account</h2>
              <p className="text-muted">Fill in your details to get started.</p>
            </div>

            {message && (
              <div className={`alert ${isSuccess ? 'alert-success' : 'alert-danger'} py-2`} role="alert">
                {message}
              </div>
            )}

            <form onSubmit={handleRegister} className="needs-validation">
              <div className="mb-3">
                <label className="form-label fw-semibold">Username</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. name"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              
              <div className="mb-3">
                <label className="form-label fw-semibold">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="At least 8 characters (1 letter, 1 number)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Company Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Company Inc."
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">Address</label>
                <textarea
                  className="form-control"
                  rows={3}
                  placeholder="Full physical address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary btn-lg w-100 fw-bold mb-3">
                Register
              </button>
            </form>

            <div className="text-center mt-3 pb-4">
              <p className="text-muted">
                Already a user?{" "}
                <Link to="/login" className="text-decoration-none fw-semibold">
                  Login here
                </Link>
              </p>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
}

export default Register;