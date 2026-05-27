import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Layout from './components/layout/Layout'
import ProtectedRoute from './components/ui/ProtectedRoute'
import Home from './pages/Home'
import Courses from './pages/Courses'
import Registration from './pages/Registration'
import ExternalData from './pages/ExternalData'
import Activity from './pages/Activity'
import FAQ from './pages/FAQ'
import Subscription from './pages/Subscription'
import Contact from './pages/Contact'
import SignIn from './pages/SignIn'
import StudentDashboard from './pages/dashboards/StudentDashboard'
import FacultyDashboard from './pages/dashboards/FacultyDashboard'
import AdminDashboard from './pages/dashboards/AdminDashboard'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="courses" element={<Courses />} />
            <Route path="registration" element={<Registration />} />
            <Route path="external-data" element={<ExternalData />} />
            <Route path="activity" element={<Activity />} />
            <Route path="faq" element={<FAQ />} />
            <Route path="subscription" element={<Subscription />} />
            <Route path="contact" element={<Contact />} />
            <Route path="sign-in" element={<SignIn />} />
            <Route
              path="dashboard/student"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="dashboard/faculty"
              element={
                <ProtectedRoute allowedRoles={['faculty']}>
                  <FacultyDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="dashboard/admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
