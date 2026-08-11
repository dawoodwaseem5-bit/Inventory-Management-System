import React, { useEffect, useState, useCallback } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { toast } from "react-toastify";
import { fetchApi } from "../api/api";
import { useAuth } from "../context/AuthContext";

function Products() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const { role } = useAuth();
  const [name, setName] = useState("");
  const [unitPrice, setUnitPrice] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");
  const [editId, setEditId] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const loadProducts = useCallback(async (q = "", s = "") => {
    try {
      const response = await fetchApi(`/products?search=${encodeURIComponent(q)}&sort=${s}`);
      if (response.ok) {
        const result = await response.json();
        setProducts(result.data || []);
      } else {
        setError("Failed to load products");
      }
    } catch (err) {
      setError("Error connecting to server");
    }
  }, []);

  useEffect(() => {
    loadProducts("", ""); 
  }, [loadProducts]);

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const endpoint = editId ? `/products/${editId}` : "/products";
    const method = editId ? "PUT" : "POST";
    try {
      const response = await fetchApi(endpoint, {
        method,
        body: JSON.stringify({
          name,
          unitPrice: parseFloat(unitPrice),
          stockQuantity: parseInt(stockQuantity),
        }),
      });
      if (response.ok) {
        setMessage(editId ? "Product updated!" : "Product added!");
        toast.success(editId ? "Product Updated!" : "Product Added!");
        handleCancel();
        loadProducts(search, sort);
      } else {
        const data = await response.json();
        setMessage(`Error: ${data.message || JSON.stringify(data.errors) || "Failed to save"}`);
      }
    } catch (err) {
      setMessage("Error saving product.");
    }
  };

  const handleEdit = (p) => {
    setEditId(p.productId);
    setName(p.name);
    setUnitPrice(p.unitPrice);
    setStockQuantity(p.stockQuantity);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetchApi(`/products/${id}`, { method: "DELETE" });
      if (response.ok) {
        setMessage("Product deleted.");
        toast.success("Product Deleted!");
        setDeleteConfirmId(null);
        loadProducts(search, sort);
      } else {
        setMessage("Failed to delete.");
        toast.error("Failed to delete product.");
      }
    } catch (err) {
      setMessage("Error deleting.");
      toast.error("Error connecting to server.");
    }
  };

  const handleCancel = () => {
    setEditId(null);
    setName("");
    setUnitPrice("");
    setStockQuantity("");
  };

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-secondary mb-0">Products Inventory</h2>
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
              loadProducts(search, sort);
            }}
          >
            <input
              type="text"
              className="form-control me-2"
              placeholder="Search products by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select 
              className="form-select me-2" 
              style={{ width: "auto", minWidth: "150px" }}
              value={sort}
              onChange={(e) => {
                const selectedSort = e.target.value;
                setSort(selectedSort);
                loadProducts(search, selectedSort);
              }}
            >
              <option value="">Sorting</option>
              <option value="asc">Price: Low to High</option>
              <option value="desc">Price: High to Low</option>
            </select>
            <button type="submit" className="btn btn-primary px-4">
              Search
            </button>
          </form>
        </div>
      </div>

      {role === "Manager" && (
        <div
          className={`card shadow-sm border-0 border-top border-4 mb-4 ${
            editId ? "border-warning" : "border-success"
          }`}
        >
          <div className="card-header bg-white border-bottom-0 pt-3 pb-0">
            <h4 className={`mb-0 ${editId ? "text-warning" : "text-success"}`}>
              {editId ? "Edit Product" : "Add New Product"}
            </h4>
          </div>
          <div className="card-body">
            <form onSubmit={handleSaveProduct} className="row g-3">
              <div className="col-md-4">
                <label className="form-label fw-semibold">Product Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label fw-semibold">Unit Price ($)</label>
                <div className="input-group">
                  <span className="input-group-text">$</span>
                  <input
                    type="number"
                    step="0.01"
                    className="form-control"
                    value={unitPrice}
                    onChange={(e) => setUnitPrice(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="col-md-4">
                <label className="form-label fw-semibold">Stock Quantity</label>
                <input
                  type="number"
                  className="form-control"
                  value={stockQuantity}
                  onChange={(e) => setStockQuantity(e.target.value)}
                  required
                />
              </div>

              {editId && message && (
                <div className="col-12 mt-3">
                  <div className="alert alert-info py-2 mb-0">{message}</div>
                </div>
              )}

              <div className="col-12 mt-4 d-flex gap-2">
                <button
                  type="submit"
                  className={`btn ${editId ? "btn-warning text-dark" : "btn-success"}`}
                >
                  {editId ? "Update Product" : "Save Product"}
                </button>
                {editId && (
                  <button type="button" className="btn btn-outline-secondary" onClick={handleCancel}>
                    Cancel Edit
                  </button>
                )}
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
                  <th className="ps-4">Product ID</th>
                  <th>Name</th>
                  <th>Unit Price</th>
                  <th>Stock Available</th>
                  {role === "Manager" && <th className="pe-4 text-end">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={role === "Manager" ? 5 : 4} className="text-center py-4 text-muted">
                      No products found.
                    </td>
                  </tr>
                ) : (
                  products.map((p) => (
                    <tr key={p.productId}>
                      <td className="ps-4 text-muted">#{p.productId}</td>
                      <td className="fw-semibold">{p.name}</td>
                      <td className="text-success fw-medium">${p.unitPrice?.toFixed(2)}</td>
                      <td>
                        <span className={`badge ${p.stockQuantity > 10 ? 'bg-secondary' : 'bg-danger'}`}>
                          {p.stockQuantity} units
                        </span>
                      </td>
                      {role === "Manager" && (
                        <td className="pe-4 text-end">
                          {deleteConfirmId === p.productId ? (
                            <div className="d-flex gap-1 justify-content-end align-items-center">
                              <span className="text-danger small fw-semibold me-1">Delete?</span>
                              <button
                                onClick={() => handleDelete(p.productId)}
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
                                onClick={() => handleEdit(p)}
                                className="btn btn-sm btn-outline-primary"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => setDeleteConfirmId(p.productId)}
                                className="btn btn-sm btn-outline-danger"
                              >
                                Delete
                              </button>
                            </div>
                          )}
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

export default Products;