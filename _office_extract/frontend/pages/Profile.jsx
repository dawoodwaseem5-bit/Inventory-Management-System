import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css"; 
import { fetchApi } from "../api/api";

function Profile() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [company, setCompany] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await fetchApi("/customers/me");
        if (response.ok) {
          const data = await response.json();
          setName(data.name || "");
          setEmail(data.email || "");
          setAddress(data.address || "");
          setCompany(data.company || "");
        } else {
          const data = await response.json().catch(() => ({}));
          setError(data.message || "Failed to load profile");
        }
      } catch (err) {
        setError("Error connecting to server");
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const response = await fetchApi("/customers/me", {
        method: "PUT",
        body: JSON.stringify({ name, address, company }),
      });
      if (response.ok) {
        setMessage("Profile updated successfully!");
      } else {
        const data = await response.json().catch(() => ({}));
        setMessage(`Error: ${data.message || "Failed to update profile"}`);
      }
    } catch (err) {
      setMessage("Error updating profile.");
    }
  };
  if (loading) {
    return (
      <div className="container-fluid py-4 d-flex justify-content-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-fluid py-4">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      </div>
    );
  }

  const isSuccess = message.includes("successfully");

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-secondary mb-0">My Profile</h2>
      </div>
      <div className="card shadow-sm border-0 border-top border-primary border-4" style={{ maxWidth: "600px" }}>
        <div className="card-header bg-white border-bottom-0 pt-4 pb-0">
          <h5 className="mb-0 text-primary fw-bold">Personal Information</h5>
          <p className="text-muted small mt-1">Update your account details and physical address.</p>
        </div>
        <div className="card-body">
          {message && (
            <div className={`alert ${isSuccess ? 'alert-success' : 'alert-danger'} py-2 mb-4`} role="alert">
              {message}
            </div>
          )}
          <form onSubmit={handleSave}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Email Address</label>
              <input 
                type="email" 
                className="form-control bg-light text-muted" 
                value={email} 
                disabled/>
              <div className="form-text">Your email address cannot be changed.</div>
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Full Name</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Company Name</label>
              <input
                type="text"
                className="form-control"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <label className="form-label fw-semibold">Physical Address</label>
              <textarea
                className="form-control"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={3}
              />
            </div>

            <button type="submit" className="btn btn-primary w-100 fw-bold">
              Save Profile
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;