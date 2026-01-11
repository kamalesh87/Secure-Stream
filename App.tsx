import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import { AuthProvider, useAuth } from './services/authContext';
import { ShieldCheck } from 'lucide-react';

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
};

const Layout = ({ children }: { children: React.ReactNode }) => {
    const { logout, user } = useAuth();
    return (
        <div className="min-h-screen flex flex-col">
            <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
                <div className="flex items-center gap-2">
                    <div className="bg-indigo-600 p-2 rounded-lg text-white">
                        <ShieldCheck size={24} />
                    </div>
                    <span className="text-xl font-bold text-slate-800 tracking-tight">Secure-Stream</span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-sm text-slate-500 hidden sm:block">
                        Signed in as <span className="font-medium text-slate-700">{user?.email}</span>
                    </span>
                    <button 
                        onClick={logout}
                        className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
                    >
                        Sign Out
                    </button>
                </div>
            </header>
            <main className="flex-1 container mx-auto p-6 max-w-7xl">
                {children}
            </main>
        </div>
    );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/projects"
            element={
              <PrivateRoute>
                <Layout>
                    <Dashboard />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route path="/" element={<Navigate to="/projects" />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;