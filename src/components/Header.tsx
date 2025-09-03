import React from 'react';
import { LogOut, User, Monitor } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  totalProblems: number;
  completedProblems: number;
}

const Header: React.FC<HeaderProps> = ({ totalProblems, completedProblems }) => {
  const { user, logout } = useAuth();
  const overallProgress = totalProblems > 0 ? (completedProblems / totalProblems) * 100 : 0;

  return (
    <header className="bg-white/10 backdrop-blur-lg border-b border-white/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <div className="inline-flex items-center justify-center w-10 h-10 bg-purple-500 rounded-lg">
              <Monitor className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">DSA Sheet</h1>
              <p className="text-sm text-gray-300">{completedProblems}/{totalProblems} problems solved</p>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="hidden sm:flex items-center space-x-3">
              <div className="w-48 h-2 bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
              <span className="text-sm font-medium text-gray-300">{Math.round(overallProgress)}%</span>
            </div>

            <div className="flex items-center space-x-3 text-white">
              <User className="w-5 h-5" />
              <span className="font-medium">{user?.username}</span>
              <button
                onClick={logout}
                className="ml-3 p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;