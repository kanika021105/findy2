import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/authcontext'
import Cursor         from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import Navbar         from './components/navbar'

import SplashPage           from './pages/SplashPage'
import LoginPage            from './pages/LoginPage'
import SignupPage           from './pages/SignupPage'
import HomePage             from './pages/HomePage'
import ListingsPage         from './pages/ListingsPage'
import ListingDetailPage    from './pages/ListingDetailPage'
import VendorsPage          from './pages/VendorsPage'
import VendorRegisterPage   from './pages/VendorRegisterPage'
import VendorDashboardPage  from './pages/VendorDashboardPage'
import WorkersPage          from './pages/WorkersPage'
import WorkerRegisterPage   from './pages/WorkerRegisterPage'
import AroundPage           from './pages/AroundPage'
import ProfilePage          from './pages/ProfilePage'

/* Protected route wrapper */
function Protected({ children }) {
  const { user, loading } = useAuth()
  if (loading) return null
  if (!user) return <Navigate to="/login" replace />
  return children
}

/* Decide when to show the Navbar */
const NO_NAV_ROUTES = ['/', '/login', '/signup']

function Layout() {
  const location = useLocation()
  const showNav  = !NO_NAV_ROUTES.includes(location.pathname)

  return (
    <>
      <Cursor />
      <ScrollProgress />
      {showNav && <Navbar />}

      <Routes>
        <Route path="/"                   element={<SplashPage />} />
        <Route path="/login"              element={<LoginPage />} />
        <Route path="/signup"             element={<SignupPage />} />

        <Route path="/home"               element={<Protected><HomePage /></Protected>} />
        <Route path="/listings"           element={<Protected><ListingsPage /></Protected>} />
        <Route path="/listings/:id"       element={<Protected><ListingDetailPage /></Protected>} />
        <Route path="/vendors"            element={<Protected><VendorsPage /></Protected>} />
        <Route path="/vendor-register"    element={<Protected><VendorRegisterPage /></Protected>} />
        <Route path="/vendor-dashboard"   element={<Protected><VendorDashboardPage /></Protected>} />
        <Route path="/workers"            element={<Protected><WorkersPage /></Protected>} />
        <Route path="/worker-register"    element={<Protected><WorkerRegisterPage /></Protected>} />
        <Route path="/around"             element={<Protected><AroundPage /></Protected>} />
        <Route path="/profile"            element={<Protected><ProfilePage /></Protected>} />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Layout />
      </AuthProvider>
    </BrowserRouter>
  )
}