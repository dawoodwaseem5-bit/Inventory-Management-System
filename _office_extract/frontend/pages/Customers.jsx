import React, { useEffect, useState, useCallback } from "react";
import "bootstrap/dist/css/bootstrap.min.css"; 
import { fetchApi } from "../api/api";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [editId, setEditId] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [address, setAddress] = useState("");

  const loadCustomers = useCallback(async (q = "") => {
    try {
      const response = await fetchApi(`/customers?search=${encodeURIComponent(q)}`);
      if (response.ok) {
        const result = await response.json();
        setCustomers(result.data || []);
      } else {
        setError("Failed to load customers");
      }
    } catch (err) {
      setError("Error connecting to server");
    }
  }, []);

  useEffect(() => {
    loadCustomers("");
  }, [loadCustomers]);

  const handleUpdateCustomer = async (e) => {
    e.preventDefault();
    try {
      const response = await fetchApi(`/customers/${editId}`, {
        method: "PUT",
        body: JSON.stringify({ name, email, company, address }),
      });
      if (response.ok) {
        setMessage("Customer updated successfully!");
        handleCancel();
        loadCustomers(search);
      } else {
        const data = await response.json();
        setMessage(
          `Error: ${data.message || JSON.stringify(data.errors) || "Failed to update"}`
        );
      }
    } catch (err) {
      setMessage("Error updating customer.");
    }
  };

  const handleEdit = (c) => {
    setEditId(c.customerId);
    setName(c.name);
    setEmail(c.email);
    setCompany(c.company || "");
    setAddress(c.address || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetchApi(`/customers/${id}`, { method: "DELETE" });
      if (response.ok) {
        setMessage("Customer deleted.");
        setDeleteConfirmId(null);
        loadCustomers(search);
      } else {
        setMessage("Failed to delete.");
      }
    } catch (err) {
      setMessage("Error deleting.");
    }
  };

  const handleCancel = () => {
    setEditId(null);
    setName("");
    setEmail("");
    setCompany("");
    setAddress("");
  };

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-secondary mb-0">Customers</h2>
      </div>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      {!editId && message && (
        <div className="alert alert-info alert-dismissible fade show" role="alert">
          {message}
          <button type="button" className="btn-close" onClick={() => setMessage("")}></button>
        </div>
      )}

      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <form
            className="d-flex"
            onSubmit={(e) => {
              e.preventDefault();
              loadCustomers(search);
            }}
          >
            <input
              type="text"
              className="form-control me-2"
              placeholder="Search by name, email, or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit" className="btn btn-primary px-4">
              Search
            </button>
          </form>
        </div>
      </div>

      {editId && (
        <div className="card shadow-sm border-0 border-top border-warning border-4 mb-4">
          <div className="card-header bg-white border-bottom-0 pt-3 pb-0">
            <h4 className="mb-0 text-warning">Edit Customer</h4>
          </div>
          <div className="card-body">
            <form onSubmit={handleUpdateCustomer} className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold">Email</label>
                <input
                  type="email"
                  className="form-control"
                  disabled
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold">Company</label>
                <input
                  type="text"
                  className="form-control"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold">Address</label>
                <input
                  type="text"
                  className="form-control"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>

              {message && (
                <div className="col-12">
                  <div className="alert alert-info py-2 mb-0">{message}</div>
                </div>
              )}

              <div className="col-12 mt-4 d-flex gap-2">
                <button type="submit" className="btn btn-warning text-dark">
                  Update Customer
                </button>
                <button type="button" className="btn btn-outline-secondary" onClick={handleCancel}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="ps-4">ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Company</th>
                  <th>Address</th>
                  <th>Created</th>
                  <th className="pe-4 text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-4 text-muted">
                      No customers found.
                    </td>
                  </tr>
                ) : (
                  customers.map((c) => (
                    <tr key={c.customerId}>
                      <td className="ps-4 text-muted">#{c.customerId}</td>
                      <td className="fw-semibold">{c.name}</td>
                      <td>{c.email}</td>
                      <td>{c.company || <span className="text-muted fst-italic">N/A</span>}</td>
                      <td>{c.address || <span className="text-muted fst-italic">N/A</span>}</td>
                      <td className="text-muted">
                        {c.createdAt ? new Date(c.createdAt).toLocaleDateString() : "N/A"}
                      </td>
                      <td className="pe-4 text-end">
                        {deleteConfirmId === c.customerId ? (
                          <div className="d-flex gap-1 justify-content-end align-items-center">
                            <span className="text-danger small fw-semibold me-1">Delete?</span>
                            <button
                              onClick={() => handleDelete(c.customerId)}
                              className="btn btn-sm btn-danger px-2 py-1"
                            >
                              Yes
                            </button>
                            <button
                              onClick={() => setDeleteConfirmId(null)}
                              className="btn btn-sm btn-secondary px-2 py-1"
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <div className="d-flex gap-2 justify-content-end">
                            <button
                              onClick={() => handleEdit(c)}
                              className="btn btn-sm btn-outline-primary"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => setDeleteConfirmId(c.customerId)}
                              className="btn btn-sm btn-outline-danger"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Customers;