import { Route, Routes } from 'react-router-dom';
import './App.css';
import { ProtectedRoute } from './components/routing/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { Dashboard } from './pages/Dashboard';
import Profile from './pages/Profile';
import Login from './pages/Login';

function App() {

  return (
    <AuthProvider>
      <Routes>
        <Route path='/' element={<Profile />} />
        <Route path='/login' element={<Login />} />
        <Route path='/dashboard'
          element={<ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
