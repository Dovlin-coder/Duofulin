import { LayoutDashboard, BarChart3, FileText, TrendingUp, ArrowRightLeft } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: LayoutDashboard, label: '资产概览' },
    { path: '/assets', icon: BarChart3, label: '资产详情' },
    { path: '/transactions', icon: FileText, label: '交易明细' },
    { path: '/analytics', icon: TrendingUp, label: '分析趋势' },
    { path: '/exchange', icon: ArrowRightLeft, label: '兑换操作' },
  ];

  return (
    <aside className="w-56 bg-white border-r border-gray-100 min-h-screen flex flex-col">
      <div className="p-6 border-b border-gray-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <LayoutDashboard className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl">Lumina</span>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-black text-white shadow-lg shadow-gray-200' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium text-sm">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4">
        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl p-4 border border-amber-200">
          <div className="flex items-start justify-between mb-2">
            <span className="text-xs font-bold text-amber-800 bg-amber-200 px-2 py-0.5 rounded-full">
              专业版
            </span>
          </div>
          <p className="text-xs text-amber-900 mb-3 leading-relaxed">
            解锁高级 AI 预测功能
          </p>
          <button className="w-full py-2 bg-amber-900 text-white text-xs font-medium rounded-lg hover:bg-amber-800 transition-colors">
            立即升级
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
