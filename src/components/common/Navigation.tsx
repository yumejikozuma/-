import React from 'react';
import { Home, PlusCircle, CheckSquare, Eye, FileText } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  const { user } = useAuth();

  const getNavigationItems = () => {
    if (user?.userType === 'student') {
      return [
      ];
    } else if (user?.userType === 'teacher') {
      return [
        { id: 'dashboard', label: 'ホーム', icon: Home },
        { id: 'pending', label: '承認待ちのチームノート', icon: CheckSquare },
        { id: 'published', label: '配信済みのチームノート', icon: Eye },
      ];
    } else if (user?.userType === 'parent') {
      return [
      ];
    }
    return [];
  };

  const navigationItems = getNavigationItems();

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto">
        <div className="flex overflow-x-auto">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'text-orange-500 border-b-2 border-orange-500 bg-orange-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;