import React, { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate } from
'react-router-dom';
import Login from './pages/Login';
import ReceptionistDashboard from './pages/ReceptionistDashboard';
import AdminDashboard from './pages/AdminDashboard';
import GuestEntryForm from './pages/GuestEntryForm';
import TicketPrinting from './pages/TicketPrinting';
import CottageMonitoring from './pages/CottageMonitoring';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/shared/ProtectedRoute';
export function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-white">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/receptionist"
              element={
              <ProtectedRoute allowedRole="receptionist">
                  <ReceptionistDashboard />
                </ProtectedRoute>
              } />
            
            <Route
              path="/receptionist/guest-entry"
              element={
              <ProtectedRoute allowedRole="receptionist">
                  <GuestEntryForm />
                </ProtectedRoute>
              } />
            
            <Route
              path="/receptionist/cottages"
              element={
              <ProtectedRoute allowedRole="receptionist">
                  <CottageMonitoring />
                </ProtectedRoute>
              } />
            
            <Route
              path="/admin"
              element={
              <ProtectedRoute allowedRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              } />
            
            <Route
              path="/admin/ticket/:id"
              element={
              <ProtectedRoute allowedRole="admin">
                  <TicketPrinting />
                </ProtectedRoute>
              } />
            
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>);

}