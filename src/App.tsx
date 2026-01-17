
import { createBrowserRouter, redirect } from 'react-router'
import './App.css'
import LoginPage from './pages/login'
import Layout from './pages/admin/layout'
import Dashboard from './pages/admin/dashboard'
import Approvals from './pages/admin/approvals'
import NotFound from './pages/not-found'
import Suppliers from './pages/admin/suppliers'
import SupplierDetails from './pages/admin/suppliers/SupplierDetails'
import Agents from './pages/admin/suppliers/agents'
import Assets from './pages/admin/assets'
import NewSupplier from './pages/admin/suppliers/NewSupplier'
import NewAgent from './pages/admin/suppliers/newAgent'
import NewAsset from './pages/admin/assets/NewAsset'

const App = createBrowserRouter([
  {
    path: "/",
    Component: LoginPage,
    // errorElement: <ErrorPage />
  },
  {
    path: "/admin",
    Component: Layout,
    // loader: ({ }) => redirect('dashboard'),

    children: [
      {
        index: true,
        loader: () => redirect("dashboard")
      },
      {
        path: 'dashboard',
        Component: Dashboard
      },
      {
        path: "suppliers-agents/suppliers/",
        Component: Suppliers
      },
      {
        path: "suppliers-agents/suppliers/new",
        Component: NewSupplier
      },
      {
        path: "suppliers-agents/suppliers/:id",
        Component: SupplierDetails
      },
      {
        path: 'assets',
        Component: Assets
      },
      {
        path: 'assets/new',
        Component: NewAsset
      },
      {
        path: "suppliers-agents/agents",
        Component: Agents
      },
      {
        path: "suppliers-agents/agents/new",
        Component: NewAgent
      },
      {
        path: 'approval-authorization/gold-purchases',
        Component: Approvals
      },
      {
        path: "*",
        Component: NotFound
      }
    ]
  },
  {
    path: "*",
    Component: NotFound
  }
])

export default App
