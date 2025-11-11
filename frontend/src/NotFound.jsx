import React from 'react'
import { useNavigate } from 'react-router-dom'

function NotFound() {
  const navigate = useNavigate();

  return (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <div className="max-w-sm w-full bg-white rounded-lg shadow-md p-6 text-center">
      <h2 className="text-2xl font-semibold text-gray-800 mb-2">404</h2>
      <p className="text-sm text-gray-500 mb-4">Page Not Found</p>
      <button
        onClick={()=> navigate('/')}
        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Go to Login
      </button>
    </div>
  </div>
  )
}

export default NotFound