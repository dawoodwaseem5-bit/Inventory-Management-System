import React, { useEffect, useState, useCallback } from "react";
import "bootstrap/dist/css/bootstrap.min.css"; 
import { fetchApi } from "../api/api";
import AiAdvisoryBox from "../components/AiAdvisoryBox";
import { useAuth } from "../context/AuthContext";

function Quotations() {
  const [quotations, setQuotations] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [finalizeId, setFinalizeId] = useState(null);
  const [finalizeTax, setFinalizeTax] = useState(0);
  const [finalizeDiscount, setFinalizeDiscount] = useState(0);
  const [sort, setSort] = useState("");
  const [advisoryWarning, setAdvisoryWarning] = useState(null); 
  
  const { role } = useAuth();

  const loadQuotations = useCallback(async (q = "", s = "") => {
    try {
      const response = await fetchApi(`/quotations?search=${encodeURIComponent(q)}&sort=${s}`);
      if (response.ok) {
        const result = await response.json();
        setQuotations(result.data || []);
      } else {
        setError("Failed to load quotations");
      }
    } catch (err) {
      setError("Error connecting to server");
    }
  }, []);

  useEffect(() => {
    loadQuotations("", "");
  }, [loadQuotations]);

  const openFinalize = (id) => {
    setFinalizeId(id);
    setFinalizeTax(0);
    setFinalizeDiscount(0);
    setAdvisoryWarning(null); 
  };

  const handleFinalize = async (e, override = false) => {
    if (e) e.preventDefault();
    try {
      const response = await fetchApi(`/quotations/${finalizeId}/finalize?confirmOverride=${override}`, {
        method: "PUT",
        body: JSON.stringify({
          taxRate: parseFloat(finalizeTax) || 0,
          discountPercent: parseFloat(finalizeDiscount) || 0,
        }),
      });

      if (response.status === 409) {
        const data = await response.json();
        setAdvisoryWarning(data.advisory); 
        return; 
      }

      if (response.ok) {
        setMessage("Quotation finalized and sent for approval.");
        setFinalizeId(null);
        setAdvisoryWarning(null);
        loadQuotations(search);
      } else {
        const data = await response.json();
        setMessage(`Error: ${data.message || "Failed to finalize"}`);
      }
    } catch (err) {
      setMessage("Error finalizing quotation.");
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      const response = await fetchApi(`/quotations/${id}/status`, {
        method: "PUT",
        body: JSON.stringify(status),
        headers: { "Content-Type": "application/json" },
      });
      if (response.ok) {
        setMessage(`Quotation marked as ${status}`);
        loadQuotations(search);
      } else {
        setMessage("Failed to update status.");
      }
    } catch (err) {
      setMessage("Error updating status.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this quotation?")) return;
    try {
      const response = await fetchApi(`/quotations/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        setMessage("Quotation deleted.");
        loadQuotations(search);
      } else {
        setMessage("Failed to delete.");
      }
    } catch (err) {
      setMessage("Error deleting.");
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Approved":
        return "bg-success";
      case "Pending":
        return "bg-warning text-dark";
      case "Rejected":
        return "bg-danger";
      case "Draft":
        return "bg-secondary";
      default:
        return "bg-primary";
    }
  };

return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-secondary mb-0">
          {role === "Customer" ? "My Quotations" : "Quotations Management"}
        </h2>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      {!finalizeId && message && (
        <div className="alert alert-info alert-dismissible fade show" role="alert">
          {message}
          <button type="button" className="btn-close" onClick={() => setMessage("")}></button>
        </div>
      )}

      {role !== "Customer" && (
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            <form
              className="d-flex"
              onSubmit={(e) => {
                e.preventDefault();
                loadQuotations(search, sort);
              }}
            >
              <input
                type="text"
                className="form-control me-2"
                placeholder="Search by quote number or customer name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button type="submit" className="btn btn-primary px-4">
                Search
              </button>
              <select 
                className="form-select me-2 ms-2" 
                style={{ width: "auto", minWidth: "180px" }}
                value={sort}
                onChange={(e) => {
                  const selectedSort = e.target.value;
                  setSort(selectedSort);
                  loadQuotations(search, selectedSort); 
                }}
              >
                <option value="">Sorting</option>
                <option value="asc">Amount: Low to High</option>
                <option value="desc">Amount: High to Low</option>
              </select>
            </form>
          </div>
        </div>
      )}

      {role === "SalesRep" && finalizeId && (
        <div className="card shadow-sm border-0 border-top border-info border-4 mb-4">
          <div className="card-header bg-white border-bottom-0 pt-3 pb-0">
            <h4 className="mb-0 text-info">Finalize Quotation #{finalizeId}</h4>
          </div>
          <div className="card-body">
            <form onSubmit={(e) => handleFinalize(e, false)} className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Tax Rate (%)</label>
                <div className="input-group">
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="form-control"
                    value={finalizeTax}
                    onChange={(e) => {
                      setFinalizeTax(e.target.value);
                      setAdvisoryWarning(null); 
                    }}
                    required
                    disabled={advisoryWarning !== null} 
                  />
                  <span className="input-group-text">%</span>
                </div>
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold">Discount (%)</label>
                <div className="input-group">
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="100"
                    className="form-control"
                    value={finalizeDiscount}
                    onChange={(e) => {
                      setFinalizeDiscount(e.target.value);
                      setAdvisoryWarning(null); 
                    }}
                    required
                    disabled={advisoryWarning !== null} 
                  />
                  <span className="input-group-text">%</span>
                </div>
              </div>

              {message && !advisoryWarning && (
                <div className="col-12 mt-3">
                  <div className="alert alert-info py-2 mb-0">{message}</div>
                </div>
              )}

              <AiAdvisoryBox 
                advisoryWarning={advisoryWarning}
                onProceed={() => handleFinalize(null, true)}
                onCancel={() => setAdvisoryWarning(null)}
              />

              {!advisoryWarning && (
                <div className="col-12 mt-4 d-flex gap-2">
                  <button type="submit" className="btn btn-info text-white fw-medium">
                    Submit Finalize
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => {
                      setFinalizeId(null);
                      setMessage("");
                      setAdvisoryWarning(null);
                    }}
                  >
                    Cancel
                  </button>
                </div>
              )}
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
                  <th>Quote Number</th>
                  <th>Status</th>
                  <th>Customer Name</th>
                  <th>Total Amount</th>
                  <th>Date</th>
                  {(role === "Manager" || role === "SalesRep") && (
                    <th className="pe-4 text-end">Actions</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {quotations.length === 0 ? (
                  <tr>
                    <td
                      colSpan={role === "Manager" || role === "SalesRep" ? 7 : 6}
                      className="text-center py-4 text-muted">
                      No quotations found.
                    </td>
                  </tr>
                ) : (
                  quotations.map((q) => (
                    <tr key={q.quotationId}>
                      <td className="ps-4 text-muted">#{q.quotationId}</td>
                      <td className="fw-semibold">{q.quotationNumber}</td>
                      <td>
                        <span className={`badge ${getStatusBadge(q.status)}`}>
                          {q.status}
                        </span>
                      </td>
                      <td>{q.customerName}</td>
                      <td className="fw-medium">${q.totalAmount?.toFixed(2)}</td>
                      <td className="text-muted">
                        {new Date(q.createdAt).toLocaleDateString()}
                      </td>

                      {role === "SalesRep" && (
                        <td className="pe-4 text-end">
                          {q.status === "Draft" && (
                            <button
                              onClick={() => openFinalize(q.quotationId)}
                              className="btn btn-sm btn-outline-info"
                            >
                              Finalize
                            </button>
                          )}
                        </td>
                      )}

                      {role === "Manager" && (
                        <td className="pe-4 text-end">
                          <div className="d-flex gap-2 justify-content-end">
                            {q.status === "Pending" && (
                              <>
                                <button
                                  onClick={() => handleUpdateStatus(q.quotationId, "Approved")}
                                  className="btn btn-sm btn-outline-success"
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => handleUpdateStatus(q.quotationId, "Rejected")}
                                  className="btn btn-sm btn-outline-warning"
                                >
                                  Reject
                                </button>
                              </>
                            )}
                            <button
                              onClick={() => handleDelete(q.quotationId)}
                              className="btn btn-sm btn-outline-danger"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      )}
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

export default Quotations;