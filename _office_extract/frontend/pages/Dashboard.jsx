import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { fetchApi } from "../api/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const STATUS_COLORS = {
  Pending: "#f0ad4e",
  Approved: "#5cb85c",
  Rejected: "#d9534f",
  Draft: "#777777",
};

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
        const response = await fetchApi("/dashboard/summary");
        if (response.ok) {
          const data = await response.json();
          setSummary(data);
        } else {
          setError("Failed to load dashboard data");
        }
    };
    loadDashboard();
  }, []);

  if (error) {
    return (
      <div className="container-fluid py-4">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="container-fluid py-4 d-flex justify-content-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  const chartData = Object.entries(summary.quotationsByStatus || {}).map(
    ([status, count]) => ({ status, count })
  );

  return (
    <div className="container-fluid py-4">
      <h2 className="mb-4 fw-bold text-secondary">Dashboard Summary</h2>

      <div className="row g-4 mb-4">
        <div className="col-12 col-md-6 col-xl-3">
          <div className="card shadow-sm border-0 border-start border-primary border-4 h-100">
            <div className="card-body">
              <h6 className="text-muted text-uppercase fw-semibold mb-2">Total Customers</h6>
              <h3 className="mb-0 fw-bold">{summary.totalCustomers}</h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-xl-3">
          <div className="card shadow-sm border-0 border-start border-success border-4 h-100">
            <div className="card-body">
              <h6 className="text-muted text-uppercase fw-semibold mb-2">Total Products</h6>
              <h3 className="mb-0 fw-bold">{summary.totalProducts}</h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-xl-3">
          <div className="card shadow-sm border-0 border-start border-success border-4 h-100">
            <div className="card-body">
              <h6 className="text-muted text-uppercase fw-semibold mb-2">Total Users</h6>
              <h3 className="mb-0 fw-bold">{summary.totalUsers}</h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-xl-3">
          <div className="card shadow-sm border-0 border-start border-warning border-4 h-100">
            <div className="card-body">
              <h6 className="text-muted text-uppercase fw-semibold mb-2">Total Quotations</h6>
              <h3 className="mb-0 fw-bold">{summary.totalQuotations}</h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-xl-3">
          <div className="card shadow-sm border-0 border-start border-info border-4 h-100">
            <div className="card-body">
              <h6 className="text-muted text-uppercase fw-semibold mb-2">Total Revenue</h6>
              <h3 className="mb-0 fw-bold">
                ${summary.totalRevenue?.toFixed(2) || "0.00"}
              </h3>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-header bg-white border-bottom-0 pt-4 pb-0">
          <h5 className="fw-bold mb-0 text-secondary">Quotations by Status</h5>
        </div>
        <div className="card-body">
          {chartData.length === 0 ? (
            <p className="text-muted">No quotation data to chart.</p>
          ) : (
            <div style={{ height: "400px", width: "100%" }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="status" axisLine={false} tickLine={false} />
                  <YAxis allowDecimals={false} axisLine={false} tickLine={false} />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="count" name="Quotations" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry) => (
                      <Cell
                        key={entry.status}
                        fill={STATUS_COLORS[entry.status] || "#0d6efd"}/>
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;