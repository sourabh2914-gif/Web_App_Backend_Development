// import React from 'react'
// import { Link } from 'react-router-dom'

// export default function Sidebar({ open, onClose, user, onLogout }) {
//   // Make sidebar persistent on md+ screens by making it static there
//   // and still usable as a slide-in menu on small screens.
//   return (
//     <>
//       <aside
//         className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r transform transition-transform ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:block`}
//         aria-hidden={!open}
//       >
//         <div className="p-4 h-full flex flex-col">
//           <div className="flex items-center justify-between mb-4">
//             {/* keep a small logo only to avoid duplicate app title */}
//             <div className="text-lg font-semibold text-indigo-600">🔷</div>
//             <button onClick={onClose} aria-label="Close menu" className="p-2 rounded hover:bg-gray-100 md:hidden">
//               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
//             </button>
//           </div>

//           <nav className="flex-1">
//             {/* Primary links - Dashboard should appear right below the app title */}
//             <div className="flex flex-col gap-3">
//               <Link to="/dashboard" onClick={onClose} className="text-sm text-gray-700 hover:text-indigo-600">Dashboard</Link>
//             </div>

//             <div className="my-4 border-t pt-4" />

//             {/* User profile block with initials avatar */}
//             <div className="flex items-center gap-3 mb-4">
//               {(() => {
//                 const nameOrEmail = user?.name || user?.email || ''
//                 let initials = 'G'
//                 if (user?.name) {
//                   const parts = user.name.trim().split(/\s+/)
//                   initials = (parts[0][0] || '') + (parts[1] ? parts[1][0] : '')
//                 } else if (user?.email) {
//                   initials = user.email.split('@')[0].slice(0,2)
//                 }
//                 initials = (initials || 'G').toUpperCase()
//                 return (
//                   <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-medium">{initials}</div>
//                 )
//               })()}
//               <div>
//                 <div className="text-sm font-medium text-gray-800">{user?.name || (user?.email && user.email.split('@')[0]) || 'Guest'}</div>
//                 {user?.email && <div className="text-xs text-gray-500">{user.email}</div>}
//               </div>
//             </div>

//             {/* Secondary links - Settings should be last */}
//             <div className="mt-auto">
//               <div className="flex flex-col gap-2 mb-3">
//                 <Link to="/settings" onClick={onClose} className="text-sm text-gray-700 hover:text-indigo-600">Settings</Link>
//               </div>

//               <div className="mb-4">
//                 {!user ? (
//                   <div className="flex flex-col gap-2">
//                     <Link to="/login" onClick={onClose} className="text-sm text-gray-700 hover:text-indigo-600">Login</Link>
//                     <Link to="/register" onClick={onClose} className="text-sm text-gray-700 hover:text-indigo-600">Register</Link>
//                   </div>
//                 ) : (
//                   <div>
//                     <button onClick={() => { onLogout(); onClose(); }} className="text-left text-sm bg-indigo-600 text-white px-3 py-1 rounded w-full">Logout</button>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </nav>

//           <div className="mt-auto text-xs text-gray-400">v1.0.0</div>
//         </div>
//       </aside>

//       {/* Backdrop only for small screens when sidebar is open */}
//       {open && (
//         <div className="fixed inset-0 z-30 bg-black opacity-25 md:hidden" onClick={onClose} aria-hidden="true"></div>
//       )}
//     </>
//   )
// }

import React from 'react'
import { Link } from 'react-router-dom'

export default function Sidebar({ open, onClose, user, onLogout }) {
  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-gradient-to-b from-indigo-600 to-purple-700 transform transition-transform duration-300 ease-in-out ${
          open ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 md:block shadow-2xl`}
        aria-hidden={!open}
      >
        <div className="p-6 h-full flex flex-col relative overflow-hidden mt-15 min-mt-5">
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full -ml-20 -mb-20"></div>

          {/* Header */}
          <div className="flex items-center justify-between mb-8 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-2xl shadow-lg">
                🔷
              </div>
              <div className="text-white font-bold text-xl">Dashboard</div>
            </div>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="p-2 rounded-lg hover:bg-white/10 transition-colors md:hidden text-white"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            </button>
          </div>

          <nav className="flex-1 flex flex-col relative z-10">
            {/* Primary Navigation */}
            <div className="space-y-2 mb-6">
              <Link
                to="/dashboard"
                onClick={onClose}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-white hover:bg-white/10 transition-all duration-200 group"
              >
                <svg
                  className="w-5 h-5 text-white/80 group-hover:text-white transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
                <span className="font-medium">Dashboard</span>
              </Link>
            </div>

            {/* Divider */}
            <div className="h-px bg-white/10 my-6"></div>

            {/* User Profile Section */}
            {user && (
              <div className="mb-6 p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
                <div className="flex items-center gap-3">
                  {(() => {
                    const nameOrEmail = user?.name || user?.email || ''
                    let initials = 'G'
                    if (user?.name) {
                      const parts = user.name.trim().split(/\s+/)
                      initials = (parts[0][0] || '') + (parts[1] ? parts[1][0] : '')
                    } else if (user?.email) {
                      initials = user.email.split('@')[0].slice(0, 2)
                    }
                    initials = (initials || 'G').toUpperCase()
                    return (
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center font-bold text-white shadow-lg">
                        {initials}
                      </div>
                    )
                  })()}
                  <div className="flex-1 min-w-0">
                    <div className="text-white font-medium text-sm truncate">
                      {user?.name || (user?.email && user.email.split('@')[0]) || 'Guest'}
                    </div>
                    {user?.email && (
                      <div className="text-white/60 text-xs truncate">{user.email}</div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Section */}
            <div className="mt-auto space-y-3">
              {/* Settings Link */}
              <Link
                to="/settings"
                onClick={onClose}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-white hover:bg-white/10 transition-all duration-200 group"
              >
                <svg
                  className="w-5 h-5 text-white/80 group-hover:text-white transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="font-medium">Settings</span>
              </Link>

              {/* Auth Section */}
              <div>
                {!user ? (
                  <div className="space-y-2">
                    <Link
                      to="/login"
                      onClick={onClose}
                      className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-white bg-white/10 hover:bg-white/20 transition-all duration-200 font-medium"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                        />
                      </svg>
                      Login
                    </Link>
                    <Link
                      to="/register"
                      onClick={onClose}
                      className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-indigo-600 bg-white hover:bg-gray-50 transition-all duration-200 font-medium shadow-lg"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                        />
                      </svg>
                      Register
                    </Link>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      onLogout()
                      onClose()
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-white bg-white/10 hover:bg-red-500/20 border border-white/20 hover:border-red-400/50 transition-all duration-200 font-medium"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                      />
                    </svg>
                    Logout
                  </button>
                )}
              </div>
            </div>

            {/* Version Footer */}
            <div className="mt-6 pt-4 border-t border-white/10">
              <div className="text-center text-white/40 text-xs font-medium">v1.0.0</div>
            </div>
          </nav>
        </div>
      </aside>

      {/* Backdrop with blur effect */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm md:hidden transition-opacity duration-300"
          onClick={onClose}
          aria-hidden="true"
        ></div>
      )}
    </>
  )
}