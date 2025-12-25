import React from 'react';
import { Briefcase, User, LayoutDashboard, Settings, LogOut, FileText, Video, Users } from 'lucide-react';
import { Role } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentRole: Role;
  setRole: (role: Role) => void;
  currentView: string;
  setView: (view: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentRole, setRole, currentView, setView }) => {
  
  const getMenuItems = () => {
    switch (currentRole) {
      case Role.CANDIDATE:
        return [
          { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
          { id: 'jobs', label: 'Tìm việc (AI Match)', icon: Briefcase },
          { id: 'cv-builder', label: 'CV Builder AI', icon: FileText },
          { id: 'my-applications', label: 'Hồ sơ của tôi', icon: User },
        ];
      case Role.EMPLOYER:
        return [
          { id: 'emp-dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'post-job', label: 'Đăng tin (AI Writer)', icon: Briefcase },
          { id: 'pipeline', label: 'Quản lý Ứng viên', icon: Users },
          { id: 'interviews', label: 'Phỏng vấn AI', icon: Video },
        ];
      case Role.ADMIN:
        return [
          { id: 'admin-overview', label: 'Thống kê', icon: LayoutDashboard },
          { id: 'user-mgmt', label: 'Người dùng', icon: Users },
          { id: 'settings', label: 'Cấu hình', icon: Settings },
        ];
      default:
        return [];
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-lg transition-all duration-300">
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <div className="bg-blue-500 p-2 rounded-lg">
              <Briefcase size={20} className="text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">AI Recruit Pro</h1>
          </div>
          <p className="text-xs text-slate-400 mt-2">Hệ thống tuyển dụng thông minh</p>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {getMenuItems().map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                currentView === item.id 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={18} />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-700">
           <div className="mb-4">
              <label className="text-xs text-slate-500 uppercase font-bold block mb-2">Chuyển vai trò (Demo)</label>
              <select 
                value={currentRole}
                onChange={(e) => {
                    setRole(e.target.value as Role);
                    setView(e.target.value === Role.ADMIN ? 'admin-overview' : e.target.value === Role.EMPLOYER ? 'emp-dashboard' : 'dashboard');
                }}
                className="w-full bg-slate-800 text-slate-200 text-xs p-2 rounded border border-slate-700 focus:outline-none focus:border-blue-500"
              >
                <option value={Role.CANDIDATE}>Người lao động</option>
                <option value={Role.EMPLOYER}>Doanh nghiệp</option>
                <option value={Role.ADMIN}>Admin</option>
              </select>
           </div>
           
           <button className="w-full flex items-center gap-2 text-slate-400 hover:text-white px-2 py-2 text-sm">
             <LogOut size={16} />
             <span>Đăng xuất</span>
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <header className="bg-white h-16 border-b border-slate-200 sticky top-0 z-10 px-8 flex items-center justify-between shadow-sm">
           <h2 className="text-lg font-semibold text-slate-800">
             {getMenuItems().find(i => i.id === currentView)?.label || 'Dashboard'}
           </h2>
           <div className="flex items-center gap-4">
             <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                  {currentRole.charAt(0)}
                </div>
                <span className="text-sm font-medium text-slate-700">
                    {currentRole === Role.CANDIDATE ? 'Nguyễn Văn A' : currentRole === Role.EMPLOYER ? 'HR Manager' : 'Admin'}
                </span>
             </div>
           </div>
        </header>

        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
