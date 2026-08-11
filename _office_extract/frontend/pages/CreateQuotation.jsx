import React, { useEffect, useState, useCallback } from "react";
import "bootstrap/dist/css/bootstrap.min.css"; 
import { useNavigate } from "react-router-dom";
import { fetchApi } from "../api/api";
import AiAdvisoryBox from "../components/AiAdvisoryBox"; 

function CreateQuotation() {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [taxRate, setTaxRate] = useState(0);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [items, setItems] = useState([
    { productId: "", quantity: 1 },
  ]);
  
  const [advisoryWarning, setAdvisoryWarning] = useState(null); 
  
  const navigate = useNavigate();

  const loadLookups = useCallback(async () => {
    try {
      const custRes = await fetchApi("/customers");
      if (custRes.ok) setCustomers((await custRes.json()).data || []);

      const prodRes = await fetchApi("/products");
      if (prodRes.ok) setProducts((await prodRes.json()).data || []);
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    loadLookups();
  }, [loadLookups]);

  const handleAddItem = () => {
    setItems([...items, { productId: "", quantity: 1 }]);
    setAdvisoryWarning(null);
  };

  const handleRemoveItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
    setAdvisoryWarning(null); 
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
    setAdvisoryWarning(null); 
  };

  const handleCreateQuotation = async (e, override = false) => {
    if (e) e.preventDefault();
    if (!customerId) return setMessage("Please select a customer");

    const validItems = items
      .filter((i) => i.productId && i.quantity > 0)
      .map((i) => ({
        productId: parseInt(i.productId),
        quantity: parseInt(i.quantity),
      }));

    if (validItems.length === 0)
      return setMessage("Please add at least one valid product item");

    try {
      const response = await fetchApi(`/quotations?confirmOverride=${override}`, {
        method: "POST",
        body: JSON.stringify({
          customerId: parseInt(customerId),
          taxRate: parseFloat(taxRate) || 0,
          discountPercent: parseFloat(discountPercent) || 0,
          items: validItems,
        }),
      });
      if (response.status === 409) {
        const data = await response.json();
        setAdvisoryWarning(data.advisory);
        return; 
      }

      if (response.ok) {
        setMessage("Quotation created successfully!");
        setAdvisoryWarning(null);
        setTimeout(() => navigate("/quotations"), 1000);
      } else {
        const data = await response.json();
        setMessage(`Error: ${data.message || "Failed to create quotation"}`);
      }
    } catch (err) {
      setMessage("Error creating quotation.");
    }
  };

  const isSuccess = message.includes("successfully");

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-secondary mb-0">Create Quotation</h2>
      </div>

      <div className="card shadow-sm border-0 border-top border-primary border-4" style={{ maxWidth: "1000px" }}>
        <div className="card-header bg-white border-bottom-0 pt-4 pb-0">
          <h5 className="mb-0 text-primary fw-bold">Quotation Details</h5>
          <p className="text-muted small mt-1">Select a customer, set tax and discount once for the whole quotation, then add products.</p>
        </div>

        <div className="card-body">
          {message && !advisoryWarning && (
            <div className={`alert ${isSuccess ? 'alert-success' : 'alert-danger'} py-2 mb-4`} role="alert">
              {message}
            </div>
          )}

          <form onSubmit={(e) => handleCreateQuotation(e, false)}>
            <div className="row g-4 mb-4">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Customer</label>
                <select
                  className="form-select"
                  value={customerId}
                  onChange={(e) => {
                    setCustomerId(e.target.value);
                    setAdvisoryWarning(null);
                  }}
                  required
                  disabled={advisoryWarning !== null}
                >
                  <option value="">-- Select Customer --</option>
                  {customers.map((c) => (
                    <option key={c.customerId} value={c.customerId}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-3">
                <label className="form-label fw-semibold">Tax Rate</label>
                <div className="input-group">
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="form-control"
                    value={taxRate}
                    onChange={(e) => {
                      setTaxRate(e.target.value);
                      setAdvisoryWarning(null);
                    }}
                    required
                    disabled={advisoryWarning !== null}
                  />
                  <span className="input-group-text">%</span>
                </div>
              </div>

              <div className="col-md-3">
                <label className="form-label fw-semibold">Discount</label>
                <div className="input-group">
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="100"
                    className="form-control"
                    value={discountPercent}
                    onChange={(e) => {
                      setDiscountPercent(e.target.value);
                      setAdvisoryWarning(null);
                    }}
                    required
                    disabled={advisoryWarning !== null}
                  />
                  <span className="input-group-text">%</span>
                </div>
              </div>
            </div>

            <hr className="text-secondary my-4" />

            <h5 className="fw-bold text-secondary mb-3">Line Items</h5>
            {items.map((item, index) => (
              <div key={index} className="row g-2 align-items-center mb-3 p-3 bg-light rounded border">
                <div className="col-12 col-lg-7">
                  <select
                    className="form-select"
                    value={item.productId}
                    onChange={(e) => handleItemChange(index, "productId", e.target.value)}
                    required
                    disabled={advisoryWarning !== null}
                  >
                    <option value="">-- Select Product --</option>
                    {products.map((p) => (
                      <option key={p.productId} value={p.productId}>
                        {p.name} (${p.unitPrice?.toFixed(2)})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-6 col-lg-3">
                  <div className="input-group">
                    <span className="input-group-text bg-white fw-semibold">Qty</span>
                    <input
                      type="number"
                      min="1"
                      className="form-control"
                      value={item.quantity}
                      onChange={(e) => handleItemChange(index, "quantity", e.target.value)}
                      required
                      disabled={advisoryWarning !== null}
                    />
                  </div>
                </div>
                <div className="col-6 col-lg-2 mt-3 mt-lg-0">
                  {items.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(index)}
                      className="btn btn-outline-danger w-100"
                      disabled={advisoryWarning !== null}
                    >
                      Remove
                    </button>
                  ) : (
                    <div className="w-100 d-none d-lg-block"></div>
                  )}
                </div>
              </div>
            ))}

            <AiAdvisoryBox 
              advisoryWarning={advisoryWarning}
              onProceed={() => handleCreateQuotation(null, true)}
              onCancel={() => setAdvisoryWarning(null)}
            />
            {!advisoryWarning && (
              <div className="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="btn btn-outline-secondary fw-medium"
                >
                  + Add Another Item
                </button>

                <button type="submit" className="btn btn-primary px-4 fw-bold">
                  Create Quotation
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateQuotation;
