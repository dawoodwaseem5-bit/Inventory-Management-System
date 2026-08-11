import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  const { role, logout } = useAuth();

  return (
    <div className="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark shadow" style={{ width: "260px", minHeight: "100vh" }}>
      <span className="fs-5 fw-bold mb-3 px-2 text-info">Sales Quotation Management Portal</span>
      <hr className="text-secondary" />
      <ul className="nav nav-pills flex-column mb-auto gap-1">
        {role !== "Customer" && (
          <li className="nav-item">
            <Link to="/" className="nav-link text-white">Dashboard</Link>
          </li>
        )}
        
        {role !== "Customer" && (
          <li className="nav-item">
            <Link to="/customers" className="nav-link text-white">Customers</Link>
          </li>
        )}

        <li className="nav-item">
          <Link to="/products" className="nav-link text-white">Products</Link>
        </li>

        {role === "SalesRep" && (
          <li className="nav-item">
            <Link to="/create-quotation" className="nav-link text-white">Create Quotation</Link>
          </li>
        )}

        {role === "Customer" && (
          <li className="nav-item">
            <Link to="/request-quotation" className="nav-link text-white">Request Quotation</Link>
          </li>
        )}
        
        <li className="nav-item">
          <Link to="/quotations" className="nav-link text-white">
            {role === "Customer" ? "My Quotations" : "Quotations"}
          </Link>
        </li>

        {role === "Customer" && (
          <li className="nav-item">
            <Link to="/profile" className="nav-link text-white">My Profile</Link>
          </li>
        )}
        
        {role === "Manager" && (
          <li className="nav-item">
            <Link to="/users" className="nav-link text-white">Add Manager/SalesRep</Link>
          </li>
        )}
      </ul>

      <hr className="text-secondary" />
      <button onClick={logout} className="btn btn-outline-danger w-100 mt-auto">
        Logout
      </button>
    </div>
  );
};

export default Sidebar;