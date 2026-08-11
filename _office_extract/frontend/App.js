import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Products from "./pages/Products";
import Quotations from "./pages/Quotations";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import CreateQuotation from "./pages/CreateQuotation";
import RequestQuotation from "./pages/RequestQuotation";
import Register from "./pages/Register";
import Users from "./pages/Users";
import Profile from "./pages/Profile";
import Sidebar from "./components/Sidebar";
import 'bootstrap/dist/css/bootstrap.min.css';
import { AuthProvider, useAuth } from "./context/AuthContext";

const ProtectedRoute = ({ children, roles }) => {
  const { token, role } = useAuth();
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  if (roles && !roles.includes(role)) {
    return <Navigate to={role === "Customer" ? "/quotations" : "/"} replace />;
  }
  return children;
};

const Layout = ({ children }) => {
  return (
    <div className="d-flex min-vh-100 bg-light">
      <Sidebar /> 
      <div className="flex-grow-1 p-4 overflow-auto">
        {children}
      </div>
    </div>
  );
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      <Route path="/" element={
        <ProtectedRoute roles={["Manager", "SalesRep"]}>
          <Layout><Dashboard /></Layout>
        </ProtectedRoute>
      } />
      
      <Route path="/customers" element={
        <ProtectedRoute roles={["Manager", "SalesRep"]}>
          <Layout><Customers /></Layout>
        </ProtectedRoute>
      } />
      
      <Route path="/products" element={
        <ProtectedRoute roles={["Manager", "SalesRep", "Customer"]}>
          <Layout><Products /></Layout>
        </ProtectedRoute>
      } />
      
      <Route path="/quotations" element={
        <ProtectedRoute>
          <Layout><Quotations /></Layout>
        </ProtectedRoute>
      } />

      <Route path="/create-quotation" element={
        <ProtectedRoute roles={["SalesRep"]}>
          <Layout><CreateQuotation /></Layout>
        </ProtectedRoute>
      } />

      <Route path="/request-quotation" element={
        <ProtectedRoute roles={["Customer"]}>
          <Layout><RequestQuotation /></Layout>
        </ProtectedRoute>
      } />

      <Route path="/profile" element={
        <ProtectedRoute roles={["Customer"]}>
          <Layout><Profile /></Layout>
        </ProtectedRoute>
      } />
      
      <Route path="/users" element={
        <ProtectedRoute roles={["Manager"]}>
          <Layout><Users /></Layout>
        </ProtectedRoute>
      } />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <ToastContainer 
        position="top-center"
        autoClose={1500}
        newestOnTop
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover={false}
      />
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;