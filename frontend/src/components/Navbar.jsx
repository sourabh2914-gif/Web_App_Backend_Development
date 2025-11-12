// import React, { useEffect, useState } from 'react'
// import { Link, useNavigate, useLocation } from 'react-router-dom'
// import Sidebar from './Sidebar'
// import { useAuth } from '../context/AuthContext'

// export default function Navbar() {
//   const { user, logout } = useAuth()
//   const [sidebarOpen, setSidebarOpen] = useState(false)
//   const navigate = useNavigate()
//   const location = useLocation()
//   const isAuthPage = location.pathname === '/login' || location.pathname === '/register'

//   // auth handled by AuthProvider; keep Navbar stateless regarding user fetching

//   function handleLogout() {
//     try { logout() } catch (e) { /* ignore */ }
//     setSidebarOpen(false)
//     navigate('/login')
//   }

//   return (
//     <>
//   <header className="bg-white border-b relative z-50">
//   <div className="container mx-auto px-4 py-1 flex items-center justify-between">
//           <div className="flex items-center gap-4">
//             {/* Sidebar toggle for small screens */}
//             <button
//               className="md:hidden p-2 rounded hover:bg-gray-100"
//               onClick={() => setSidebarOpen(true)}
//               aria-label="Open menu"
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
//             </button>

//             <Link to="/" className="text-xl font-semibold text-indigo-600">MyApp</Link>
//           </div>

//           <nav className="hidden md:flex items-center gap-4">
//             {!user ? (
//               <>
//                 <Link to="/login" className="text-sm text-gray-700 hover:text-indigo-600">Login</Link>
//                 <Link to="/register" className="text-sm text-gray-700 hover:text-indigo-600">Register</Link>
//               </>
//             ) : (
//               <div className="flex items-center gap-3">
//                 <span className="text-sm text-gray-700">Hello, <strong>{user.name}</strong></span>
//                 <button onClick={handleLogout} className="text-sm bg-indigo-600 text-white px-3 py-1 rounded">Logout</button>
//               </div>
//             )}
//           </nav>
//         </div>
//       </header>

//       {!isAuthPage && (
//         <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} user={user} onLogout={handleLogout} />
//       )}
//     </>
//   )
// }

import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register'

  const handleLogout = () => {
    try { logout() } catch (e) { /* ignore */ }
    setSidebarOpen(false)
    navigate('/login')
  }

  return (
    <>
      {/* <header className="backdrop-blur-md bg-gradient-to-r from-purple-100 via-indigo-50 to-purple-100/90 border-b border-purple-200 shadow-sm relative z-50"> */}
      <header className="fixed top-0 left-0 w-full backdrop-blur-md bg-gradient-to-r from-purple-100 via-indigo-50 to-purple-100/90 border-b border-purple-200 shadow-sm z-50 min-m-2">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">

          <div className="flex items-center gap-4">
            {/* Sidebar toggle for small screens */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-purple-100 transition-colors m-15"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <svg
                className="w-6 h-6 text-indigo-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <Link
              to="/"
              className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-wide"
            >
              MyApp
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="text-sm text-gray-700 hover:text-indigo-600 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="text-sm text-gray-700 hover:text-indigo-600 transition-colors"
                >
                  Register
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-700">
                  Hello, <strong className="text-indigo-600">{user.name}</strong>
                </span>
                <button
                  onClick={handleLogout}
                  className="text-sm bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-1.5 rounded-lg shadow hover:opacity-90 transition"
                >
                  Logout
                </button>
              </div>
            )}
          </nav>
        </div>
      </header>

      {!isAuthPage && (
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} user={user} onLogout={handleLogout} />
      )}
    </>
  )
}
