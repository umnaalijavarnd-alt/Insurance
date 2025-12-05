"use client"

import { useEffect } from "react"
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import Navigation from "./components/Navigation"
import HomePage from "./pages/HomePage"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import SearchPage from "./pages/SearchPage"
import PolicyDetailsPage from "./pages/PolicyDetailsPage"
import ComparisonPage from "./pages/ComparisonPage"
import CheckoutPage from "./pages/CheckoutPage"
import DashboardPage from "./pages/DashboardPage"
import MyPoliciesPage from "./pages/MyPoliciesPage"
import ClaimsPage from "./pages/ClaimsPage"
import ProfilePage from "./pages/ProfilePage"
import { loadUserFromStorage } from "./redux/slices/authSlice"
import "bootstrap/dist/css/bootstrap.min.css"
import "./App.css"

function App() {
  const dispatch = useDispatch()
  const { user, isLoading } = useSelector((state) => state.auth)

  useEffect(() => {
    dispatch(loadUserFromStorage())
  }, [dispatch])

 if (isLoading) {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: "100vh" }}
    >
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
}

  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={!user ? <LoginPage /> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={!user ? <RegisterPage /> : <Navigate to="/dashboard" />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/policy/:id" element={<PolicyDetailsPage />} />
        <Route path="/compare" element={<ComparisonPage />} />
        <Route path="/checkout/:policyId" element={user ? <CheckoutPage /> : <Navigate to="/login" />} />
        <Route path="/dashboard" element={user ? <DashboardPage /> : <Navigate to="/login" />} />
        <Route path="/my-policies" element={user ? <MyPoliciesPage /> : <Navigate to="/login" />} />
        <Route path="/claims" element={user ? <ClaimsPage /> : <Navigate to="/login" />} />
        <Route path="/profile" element={user ? <ProfilePage /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  )
}

export default App
