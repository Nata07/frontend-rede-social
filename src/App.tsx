import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { ErrorBoundary } from './components/ErrorBoundary'
import { HomePage } from './pages/home/HomePage'
import { LoginPage } from './pages/auth/Login/Login'
import { RegisterPage } from './pages/auth/Register/Register'
import { FeedPage } from './pages/feed/FeedPage'
import { ProfilePage } from './pages/profile/ProfilePage'
import { DocsPage } from './pages/docs/DocsPage'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/feed" element={
              <ErrorBoundary>
                <FeedPage />
              </ErrorBoundary>
            } />
            <Route path="/profile" element={
              <ErrorBoundary>
                <ProfilePage />
              </ErrorBoundary>
            } />
            <Route path="/docs" element={<DocsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
