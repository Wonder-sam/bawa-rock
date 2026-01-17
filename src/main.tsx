import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import ToastContextProvider from './contexts/ToastContext.tsx'
import AuthContextProvider from './contexts/AuthContext.tsx'
import { RouterProvider } from 'react-router'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastContextProvider>
      <AuthContextProvider>
        <RouterProvider router={App} />
      </AuthContextProvider>
    </ToastContextProvider>
  </StrictMode>,
)
