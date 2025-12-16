import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './lib/store';

// Pages
import Login from './pages/Login';
import AdminDashboard from './pages/admin/Dashboard';
import AdminMonitor from './pages/admin/Monitor';
import AssistantHome from './pages/assistant/AssistantHome';
import AssistantChat from './pages/assistant/Chat';

const ProtectedRoute = ({ children, allowedRole }) => {
  const user = useStore(state => state.user);

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to="/" replace />; // Or unauthorized page
  }

  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/monitor/:sessionId"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminMonitor />
            </ProtectedRoute>
          }
        />

        {/* Assistant Routes */}
        <Route
          path="/assistant"
          element={
            <ProtectedRoute allowedRole="assistant">
              <AssistantHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/assistant/chat/:sessionId"
          element={
            <ProtectedRoute allowedRole="assistant">
              <AssistantChat />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
