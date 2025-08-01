import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginForm from './components/auth/LoginForm';
import Header from './components/common/Header';
import Navigation from './components/common/Navigation';
import Dashboard from './components/dashboard/Dashboard';
import CreateReport from './components/student/CreateReport';
import MyReports from './components/student/MyReports';
import PendingReports from './components/teacher/PendingReports';
import ReportsList from './components/parent/ReportsList';
import LoadingSpinner from './components/common/LoadingSpinner';

const AppContent: React.FC = () => {
  const { user, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState(() => {
    // 保護者の場合は配信済みチームノート一覧を初期表示
    return 'dashboard';
  });
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // ユーザーが変更された時の処理
  React.useEffect(() => {
    if (user?.userType === 'parent') {
      setActiveTab('reports');
    } else if (user) {
      setActiveTab('dashboard');
    }
  }, [user]);

  const handleReportSubmitted = () => {
    setRefreshTrigger(prev => prev + 1);
    setActiveTab('my-reports');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <LoadingSpinner size="lg" message="読み込み中..." />
      </div>
    );
  }

  if (!user) {
    return <LoginForm />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveTab} />;
      case 'create':
        return <CreateReport onReportSubmitted={handleReportSubmitted} onNavigate={setActiveTab} />;
      case 'my-reports':
        return <MyReports onNavigate={setActiveTab} refreshTrigger={refreshTrigger} />;
      case 'pending':
        return <PendingReports />;
      case 'published':
        return <ReportsList />;
      case 'reports':
        return <ReportsList onNavigate={setActiveTab} />;
      case 'report-detail-1':
        return <ReportsList onNavigate={setActiveTab} initialSelectedReportId="1" />;
      case 'report-detail-2':
        return <ReportsList onNavigate={setActiveTab} initialSelectedReportId="2" />;
      default:
        return <Dashboard onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header onNavigate={setActiveTab} />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="py-6">
        {renderContent()}
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;