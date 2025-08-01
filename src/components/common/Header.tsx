import React from 'react';
import { LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface HeaderProps {
  onNavigate: (tab: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const { user, logout } = useAuth();

  const handleLogoClick = () => {
    onNavigate('dashboard');
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer hover:scale-105 transition-all duration-300 group"
            onClick={handleLogoClick}
          >
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg shadow-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <div className="w-6 h-6 bg-white rounded-sm shadow-inner"></div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full shadow-md group-hover:scale-125 transition-transform duration-300"></div>
                <div className="absolute top-1 left-1 w-2 h-2 bg-gradient-to-br from-orange-300 to-orange-500 rounded-full opacity-60"></div>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="text-xl font-bold leading-none">
                <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">部活</span>
                <span className="bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent ml-1">テラス</span>
              </div>
              <div className="text-xs text-gray-500 font-medium tracking-wide">Club Terrace</div>
            </div>
          </div>

          {/* User Info and Logout */}
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-700">
              <span className="font-medium">{user?.name}</span>
              <span className="text-gray-500 ml-1">
                ({user?.userType === 'student' ? '生徒' : 
                  user?.userType === 'teacher' ? '教員' : 
                  user?.userType === 'parent' ? '保護者' : user?.userType})
              </span>
            </div>
            <button
              onClick={logout}
              className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors duration-200"
            >
              <LogOut className="h-4 w-4" />
              <span>ログアウト</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;