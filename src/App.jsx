
import { Route, BrowserRouter as Router, Routes, Navigate } from "react-router-dom";
import './App.css'
import { ThemeProvider } from './context/ThemeProvider';
import AuthPage from "./auth/AuthPage";
import Dashboard from "./pages/Dashboard";
import Layout from "./Layout";
import ProtectedRoute from "./router/ProtectedRoute";
import NotificationContainer from "./components/NotificationContainer";

function App() {

  return (
    <ThemeProvider defaultTheme="light">
      <Router>
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<AuthPage />} />
              <Route path="/register" element={<AuthPage />} />
              <Route path="/dashboard" element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>} />
            </Routes>
            <NotificationContainer />
          </Router>

    </ThemeProvider>
  )
}

export default App

