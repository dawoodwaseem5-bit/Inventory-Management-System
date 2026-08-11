import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { fetchApi } from "../api/api";

function Users() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("SalesRep");
  const [message, setMessage] = useState("");

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      const response = await fetchApi("/users", {
        method: "POST",
        body: JSON.stringify({ username, email, password, role }),
      });
      const data = await response.json();
      if (response.ok) {
        setMessage("User added successfully!");
        setUsername("");
        setEmail("");
        setPassword("");
      } else {
        setMessage(`Error: ${data.message || "Failed to add user"}`);
      }
    } catch (error) {
      setMessage("Network error.");
    }
  };
   
  const isSuccess = message.includes("successfully");

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-secondary mb-0">Manage Users</h2>
      </div>
      
      <div className="card shadow-sm border-0 border-top border-primary border-4" style={{ maxWidth: "800px" }}>
        <div className="card-header bg-white border-bottom-0 pt-4 pb-0">
          <h4 className="mb-0 text-primary">Add New User</h4>
          <p className="text-muted small mt-1">Create accounts for Managers or Sales Representatives.</p>
        </div>
        
        <div className="card-body">
          {message && (
            <div className={`alert ${isSuccess ? 'alert-success' : 'alert-danger'} py-2`} role="alert">
              {message}
            </div>
          )}

          <form onSubmit={handleAddUser} className="row g-3">
            <div className="col-md-6">
              <label className="form-label fw-semibold">Username</label>
              <input 
                type="text" 
                className="form-control"
                placeholder="e.g name"
                value={username} 
                onChange={e => setUsername(e.target.value)} 
                required 
              />
            </div>
            
            <div className="col-md-6">
              <label className="form-label fw-semibold">Email Address</label>
              <input 
                type="email" 
                className="form-control"
                placeholder="name@company.com"
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                required 
              />
            </div>
            
            <div className="col-md-6">
              <label className="form-label fw-semibold">Password</label>
              <input 
                type="password" 
                className="form-control"
                placeholder="••••••••"
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                required 
              />
            </div>
            
            <div className="col-md-6">
              <label className="form-label fw-semibold">Role</label>
              <select 
                className="form-select"
                value={role} 
                onChange={e => setRole(e.target.value)}
              >
                <option value="SalesRep">Sales Rep</option>
                <option value="Manager">Manager</option>
              </select>
            </div>
            
            <div className="col-12 mt-4">
              <button type="submit" className="btn btn-primary px-4 fw-medium">
                Add User
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Users;