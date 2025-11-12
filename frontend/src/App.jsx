

// import React from 'react';
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import Login from './pages/Login';


// function App() {
//   return <h1 className="text-center text-2xl mt-20">React is Working ✅</h1>;
// }

// export default App;


import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

function App() {
  const token = localStorage.getItem('token');
  // hide sidebar padding on auth pages
  const location = useLocation()
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register'

  return (
      <div className="min-h-screen bg-gray-50">
        <Navbar className="fixed top-0 left-0 w-full"/>
  <main className={`pt-0 pb-4 px-4 ${!isAuthPage ? 'md:pl-64' : ''}`}>
        <div className="mx-auto max-w-7xl m-15">
          <Routes>
            <Route
              path="/"
              element={token ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />}
            />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </main>
    </div>
  )
}

export default App;
