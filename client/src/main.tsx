import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Main from './layouts/Main.tsx'
import Home from './pages/Home.tsx'
import Login from './pages/Login.tsx'
import Register from './pages/Register.tsx'
import ProductDetails from './pages/ProductDetails.tsx'
import { Provider } from 'react-redux'
import { persistor, store } from './stores/index.ts'
import IsLogin from './pages/protector/IsLogin.tsx'
import Profile from './pages/Profile.tsx'
import ResetPassword from './pages/ResetPassword.tsx'
import ForgotPassword from './pages/ForgotPassword.tsx'
import ProductsFilter from './pages/ProductsFilter.tsx'
import IsAdmin from './pages/protector/IsAdmin.tsx'
import ProductCreate from './pages/Admin/ProductCreate.tsx'
import Panel from './pages/Admin/Panel.tsx'
import ProductUpdate from './pages/Admin/ProductUpdate.tsx'
import ProductManagement from './pages/Admin/ProductManagement.tsx'
import Dashboard from './pages/Admin/Dashboard.tsx'
import { PersistGate } from 'redux-persist/integration/react'
import ConfirmOrder from './pages/order/ConfirmOrder.tsx'
import Cancelled from './pages/order/Cancelled.tsx'
import OrderTablePage from './pages/order/OrderTablePage.tsx'
import OrderManagement from './pages/Admin/OrderManagement.tsx'
import About from './pages/About.tsx'
import Contact from './pages/Contact.tsx'

const router = createBrowserRouter([
  {
    path : "/",
    element : <Main />,
    children : [
      {
        index : true,
        element : <Home />
      },
      {
        path : "/login",
        element : <Login />
      },
      {
        path : "/register",
        element : <Register />
      },
      {
        path : "/forgot-password",
        element : <ForgotPassword />
      },
      {
        path : "/reset-password/:id",
        element : <ResetPassword />
      },
      {
        path : "/products/:id",
        element : <ProductDetails />
      },
      {
        path : "/products/filter",
        element : <ProductsFilter />
      },
      {
        path : "/about",
        element : <About />
      },
      {
        path : "/contact",
        element : <Contact />
      },
      {
        path : "/profile",
        element : <IsLogin>
          <Profile />
        </IsLogin>
      },
      {
        path : "/admin",
        element : <IsAdmin>
          <Panel />
        </IsAdmin>,
        children : [
          {
            path : "/admin/dashboard",
            element : <Dashboard />
          },
          {
            path : "/admin/product-management",
            element : <ProductManagement />
          },
          {
            path : "/admin/create-product",
            element : <ProductCreate />
          },
          {
            path : "/admin/edit-product/:id",
            element : <ProductUpdate />
          },
          {
            path : "/admin/order-management",
            element : <OrderManagement />
          },
        ]
      },
      {
        path : "/order-success",
        element : <ConfirmOrder />
      },
      {
        path : "/order-cancelled",
        element : <Cancelled />
      },
      {
        path : "/orders",
        element : (
          <IsLogin>
            <OrderTablePage />
          </IsLogin>
        )
      }
    ]
  }
])
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <RouterProvider router={router}/>
      </PersistGate>
    </Provider>
  </StrictMode>,
)
