import { Bell, Search, Plus, ArrowUpRight, ArrowDownRight, ChevronRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartData = [
  { name: '周一', 收入: 4000, 支出: 2400 },
  { name: '周二', 收入: 3000, 支出: 1398 },
  { name: '周三', 收入: 2000, 支出: 9800 },
  { name: '周四', 收入: 2780, 支出: 3908 },
  { name: '周五', 收入: 1890, 支出: 4800 },
  { name: '周六', 收入: 2390, 支出: 3800 },
  { name: '周日', 收入: 3490, 支出: 4300 },
];

const holdingAssets = [
  { id: 1, name: '比特币', symbol: 'BTC', logo: '₿', price: '¥482,900.00', change: '+2.4%', isPositive: true },
  { id: 2, name: '以太坊', symbol: 'ETH', logo: 'Ξ', price: '¥124,500.00', change: '-0.8%', isPositive: false },
  { id: 3, name: '特斯拉', symbol: 'TSLA.O', logo: 'TS', price: '¥210,400.00', change: '+5.1%', isPositive: true },
  { id: 4, name: '实物黄金', symbol: 'GLD', logo: '🏆', price: '¥89,200.00', change: '+0.2%', isPositive: true },
  { id: 5, name: '英伟达', symbol: 'NVDA.O', logo: 'NVIDIA', price: '¥342,100.00', change: '+1.9%', isPositive: true },
];

const Dashboard = () => {
  return (
    <div className="p-8 max-w-7xl">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">早安，Lumina 用户</h1>
          <p className="text-sm text-gray-500">今天是 2026年05月20日，欢迎回到您的金融中心。</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="搜索功能、资产..."
              className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5"
            />
          </div>
          <button className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
            <Bell className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
            <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-bold text-sm">谢</span>
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-gray-900">谢俊豪</p>
              <p className="text-xs text-gray-500">高级合伙人</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-black text-white rounded-3xl p-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-xs">总资产净值</span>
            <ChevronRight className="w-5 h-5 text-gray-500" />
          </div>
          <div className="mb-6">
            <p className="text-4xl font-bold mb-2">¥ 2,845,920.00</p>
            <p className="text-green-400 text-sm flex items-center gap-1">
              <ArrowUpRight className="w-4 h-4" />
              +12.4% 较上月
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-white/10 hover:bg-white/20 text-white py-3 px-4 rounded-xl text-sm font-medium transition-colors">
              存入
            </button>
            <button className="bg-white text-black py-3 px-4 rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors">
              转账
            </button>
          </div>
        </div>

        <div className="lg:col-span-2 grid grid-cols-2 gap-4">
          <div className="bg-blue-100 rounded-3xl p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                  <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                </div>
              </div>
              <span className="text-xs text-blue-700 bg-blue-200 px-2 py-0.5 rounded-full font-medium">概览</span>
            </div>
            <p className="text-blue-900 font-medium mb-1">活跃持仓项目</p>
            <p className="text-blue-950 text-2xl font-bold">14 个</p>
          </div>

          <div className="bg-purple-100 rounded-3xl p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                  <Plus className="w-3 h-3 text-white" />
                </div>
              </div>
              <span className="text-xs text-purple-700 bg-purple-200 px-2 py-0.5 rounded-full font-medium">活动</span>
            </div>
            <p className="text-purple-900 font-medium mb-1">待处理提醒</p>
            <p className="text-purple-950 text-2xl font-bold">08 项</p>
          </div>

          <div className="bg-pink-100 rounded-3xl p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <div className="w-5 h-5 bg-pink-500 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
              <span className="text-xs text-pink-700 bg-pink-200 px-2 py-0.5 rounded-full font-medium">广告值</span>
            </div>
            <p className="text-pink-900 font-medium mb-1">营销转化率</p>
            <p className="text-pink-950 text-2xl font-bold">4.2%</p>
          </div>

          <div className="bg-amber-100 rounded-3xl p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <div className="w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center">
                  <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                </div>
              </div>
              <span className="text-xs text-amber-700 bg-amber-200 px-2 py-0.5 rounded-full font-medium">关键词</span>
            </div>
            <p className="text-amber-900 font-medium mb-1">本月搜索指数</p>
            <p className="text-amber-950 text-2xl font-bold">12,400</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-900">热门产品持仓 (Top 5)</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              查看全部 →
            </button>
          </div>
          <div className="space-y-3">
            {holdingAssets.map((asset) => (
              <div key={asset.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-bold text-sm border border-gray-100">
                    {asset.logo}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{asset.name} ({asset.symbol})</p>
                    <p className="text-xs text-gray-500">纳斯达克 / 计算机</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900 text-sm">{asset.price}</p>
                  <p className={`text-xs font-medium ${asset.isPositive ? 'text-green-600' : 'text-red-500'}`}>
                    {asset.change}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-900">本周收支概览</h2>
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="w-4 h-4 flex flex-col gap-0.5">
                <div className="w-full h-0.5 bg-gray-400 rounded-full"></div>
                <div className="w-3 h-0.5 bg-gray-400 rounded-full"></div>
                <div className="w-2 h-0.5 bg-gray-400 rounded-full"></div>
              </div>
            </button>
          </div>
          <div className="h-64 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#86efac" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#86efac" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f0abfc" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f0abfc" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Area type="monotone" dataKey="收入" stroke="#86efac" fillOpacity={1} fill="url(#colorIncome)" strokeWidth={3} />
                <Area type="monotone" dataKey="支出" stroke="#f0abfc" fillOpacity={1} fill="url(#colorExpense)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-2xl p-4">
              <p className="text-xs text-gray-500 mb-1">总收入</p>
              <p className="text-lg font-bold text-green-600">¥ 42,000</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-4">
              <p className="text-xs text-gray-500 mb-1">总支出</p>
              <p className="text-lg font-bold text-pink-500">¥ 28,400</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
