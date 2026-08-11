import React, { useEffect, useState, useCallback } from "react";
import "bootstrap/dist/css/bootstrap.min.css"; 
import { useNavigate } from "react-router-dom";
import { fetchApi } from "../api/api";

function RequestQuotation() {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const [items, setItems] = useState([{ productId: "", quantity: 1 }]);
  const navigate = useNavigate();

  const loadProducts = useCallback(async () => {
      const prodRes = await fetchApi("/products");
      if (prodRes.ok) setProducts((await prodRes.json()).data || []);

  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleAddItem = () => {
    setItems([...items, { productId: "", quantity: 1 }]);
  };

  const handleRemoveItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validItems = items
      .filter((i) => i.productId && i.quantity > 0)
      .map((i) => ({
        productId: parseInt(i.productId),
        quantity: parseInt(i.quantity),
        discountPercent: 0,
      }));

    if (validItems.length === 0)
      return setMessage("Please add at least one valid product item");

      const response = await fetchApi("/quotations", {
        method: "POST",
        body: JSON.stringify({ items: validItems }),
      });

      if (response.ok) {
        setMessage("Quotation request submitted!");
        setItems([{ productId: "", quantity: 1 }]);
        setTimeout(() => navigate("/quotations"), 1000);
      } else {
        const data = await response.json();
        setMessage(`Error: ${data.message || "Failed to submit request"}`);
      }
  };

  const isSuccess = message.includes("submitted");

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-secondary mb-0">Request Quotation</h2>
      </div>

      <div className="card shadow-sm border-0 border-top border-primary border-4" style={{ maxWidth: "800px" }}>
        <div className="card-header bg-white border-bottom-0 pt-4 pb-0">
          <h5 className="mb-0 text-primary fw-bold">Line Items</h5>
        </div>

        <div className="card-body">
          {message && (
            <div className={`alert ${isSuccess ? 'alert-success' : 'alert-danger'} py-2 mb-4`} role="alert">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {items.map((item, index) => (
              <div key={index} className="row g-2 align-items-center mb-3 p-3 bg-light rounded border">
                <div className="col-12 col-md-7">
                  <select
                    className="form-select"
                    value={item.productId}
                    onChange={(e) => handleItemChange(index, "productId", e.target.value)}
                    required
                  >
                    <option value="">-- Select a Product --</option>
                    {products.map((p) => (
                      <option key={p.productId} value={p.productId}>
                        {p.name} (${p.unitPrice?.toFixed(2)})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-8 col-md-3">
                  <div className="input-group">
                    <span className="input-group-text bg-white fw-semibold">Qty</span>
                    <input
                      type="number"
                      min="1"
                      className="form-control"
                      value={item.quantity}
                      onChange={(e) => handleItemChange(index, "quantity", e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="col-4 col-md-2">
                  {items.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(index)}
                      className="btn btn-outline-danger w-100"
                    >
                      Remove
                    </button>
                  ) : (
                    <div className="w-100"></div>
                  )}
                </div>
              </div>
            ))}

            <div className="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
              <button
                type="button"
                onClick={handleAddItem}
                className="btn btn-outline-secondary fw-medium"
              >
                + Add Another Item
              </button>

              <button type="submit" className="btn btn-primary px-4 fw-bold">
                Submit Request
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
export default RequestQuotation;