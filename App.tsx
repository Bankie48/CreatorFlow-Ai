
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import ScriptEngine from './pages/ScriptEngine';
import ScriptEditor from './pages/ScriptEditor';
import Voiceover from './pages/Voiceover';
import Teleprompter from './pages/Teleprompter';
import Analytics from './pages/Analytics';
import Vault from './pages/Vault';
import Subscription from './pages/Subscription';
import PaymentSuccess from './pages/PaymentSuccess';
import Profile from './pages/Profile';
import Security from './pages/Security';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import AdminDashboard from './pages/AdminDashboard';
import Trends from './pages/Trends';
import GeneratedVideo from './pages/GeneratedVideo';
import BottomNav from './components/BottomNav';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider, useAuth } from './context/AuthContext';

const InactivityHandler: React.FC = () => {
    const { isIdle, resetIdle, logout } = useAuth();
    
    if (!isIdle) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md animate-fade-in">
            <div className="bg-surface border border-border w-full max-w-sm rounded-[2rem] p-8 shadow-2xl text-center space-y-6">
                <div className="size-20 bg-primary/10 border border-primary/20 rounded-full mx-auto flex items-center justify-center">
                    <span className="material-symbols-outlined text-4xl text-primary animate-pulse">timer</span>
                </div>
                <div>
                    <h2 className="text-xl font-black mb-2">Session Expiring</h2>
                    <p className="text-xs text-gray-500 leading-relaxed">
                        You've been inactive for a while. For your security, you will be logged out in 2 minutes.
                    </p>
                </div>
                <div className="space-y-3">
                    <button 
                        onClick={resetIdle}
                        className="w-full py-4 bg-primary text-black font-black rounded-2xl shadow-lg shadow-primary/20 active:scale-95 transition-all"
                    >
                        Stay Logged In
                    </button>
                    <button 
                        onClick={logout}
                        className="w-full py-3 text-xs font-bold text-gray-500 hover:text-red-500 transition-colors"
                    >
                        Log Out Now
                    </button>
                </div>
            </div>
        </div>
    );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="bg-background text-white min-h-screen font-sans antialiased selection:bg-primary selection:text-black">
      {children}
      <BottomNav />
      <InactivityHandler />
    </div>
  );
};

// Protected Route for Admin
const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { isAdmin } = useAuth();
    if (!isAdmin) {
        return <Navigate to="/login" replace />;
    }
    return <>{children}</>;
}

const App: React.FC = () => {
  return (
    <AuthProvider>
        <LanguageProvider>
            <Router>
            <Layout>
                <Routes>
                <Route path="/" element={<Navigate to="/onboarding" replace />} />
                <Route path="/onboarding" element={<Onboarding />} />
                <Route path="/login" element={<Login />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                
                {/* User Routes */}
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/script-engine" element={<ScriptEngine />} />
                <Route path="/script-editor" element={<ScriptEditor />} />
                <Route path="/voiceover" element={<Voiceover />} />
                <Route path="/teleprompter" element={<Teleprompter />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/vault" element={<Vault />} />
                <Route path="/subscription" element={<Subscription />} />
                <Route path="/payment-success" element={<PaymentSuccess />} />
                <Route path="/settings" element={<Profile />} />
                <Route path="/security" element={<Security />} />
                <Route path="/trends" element={<Trends />} />
                <Route path="/generated-video" element={<GeneratedVideo />} />
                
                {/* Admin Routes */}
                <Route path="/admin" element={
                    <AdminRoute>
                        <AdminDashboard />
                    </AdminRoute>
                } />
                </Routes>
            </Layout>
            </Router>
        </LanguageProvider>
    </AuthProvider>
  );
};

export default App;
