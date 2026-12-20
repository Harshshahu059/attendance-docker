import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AdminLayout from './layout/adminLayout/AdminLayout'
import PublicRoutes from './routes/PublicRoutes'
import { BrowserRouter as Router } from "react-router";
import { Toaster } from 'react-hot-toast'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='app'>
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#ffffff',        // clean white base
            color: '#111111',             // soft black text
            borderRadius: '12px',
            padding: '14px 18px',
            fontWeight: 500,
            fontSize: '14px',
            border: '1px solid #e5e7eb',  // subtle neutral border
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
          },
          success: {
            style: {
              borderLeft: '4px solid #16a34a',
            },
            iconTheme: {
              primary: '#16a34a',
              secondary: '#ffffff',
            },
          },
          error: {
            style: {
              borderLeft: '4px solid #dc2626',
            },
            iconTheme: {
              primary: '#dc2626',
              secondary: '#ffffff',
            },
          },
        }}
      />

      <Router>
        <PublicRoutes />
      </Router>
    </div>
  )
}

export default App
