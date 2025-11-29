import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Header } from './components/Header';
import { Auth } from './components/Auth';
import { ResumeUpload } from './components/ResumeUpload';
import { JobMatching } from './components/JobMatching';
import { ResumeOptimizer } from './components/ResumeOptimizer';
import { AdminDashboard } from './components/AdminDashboard';
import { Upload, Target, Sparkles, Briefcase } from 'lucide-react';

function Dashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('upload');
  const [refreshKey, setRefreshKey] = useState(0);

  const tabs = user?.role === 'admin'
    ? [
        { id: 'admin', label: 'Job Management', icon: Briefcase },
      ]
    : [
        { id: 'upload', label: 'Upload Resume', icon: Upload },
        { id: 'matching', label: 'Job Matching', icon: Target },
        { id: 'optimizer', label: 'AI Optimizer', icon: Sparkles },
      ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex space-x-2 bg-slate-800/50 backdrop-blur-sm rounded-xl p-2 border border-slate-700">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                      : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="animate-fadeIn">
          {user?.role === 'admin' ? (
            <AdminDashboard />
          ) : (
            <>
              {activeTab === 'upload' && (
                <ResumeUpload onUploadComplete={() => setRefreshKey(refreshKey + 1)} />
              )}
              {activeTab === 'matching' && <JobMatching key={refreshKey} />}
              {activeTab === 'optimizer' && <ResumeOptimizer />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return user ? <Dashboard /> : <Auth />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
