import { Search, Bell, ArrowUpRight, ArrowDownRight, ShoppingCart, ArrowUpDown, Plus } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const performanceData = [
  { month: '2025-06', 年化收益率曲线: 12 },
  { month: '2025-07', 年化收益率曲线: 18 },
  { month: '2025-08', 年化收益率曲线: 15 },
  { month: '2025-09', 年化收益率曲线: 22 },
  { month: '2025-10', 年化收益率曲线: 28 },
  { month: '2025-11', 年化收益率曲线: 25 },
  { month: '2025-12', 年化收益率曲线: 32 },
  { month: '2026-01', 年化收益率曲线: 30 },
  { month: '2026-02', 年化收益率曲线: 35 },
  { month: '2026-03', 年化收益率曲线: 40 },
  { month: '2026-04', 年化收益率曲线: 38 },
  { month: '2026-05', 年化收益率曲线: 45 },
];

const holdings = [
  { name: '国债 01928', share: '32%', value: '¥154,528', return: '+2.1%', positive: true },
  { name: '沪深300 ETF', share: '28%', value: '¥135,212', return: '+4.8%', positive: true },
  { name: '科技龙头', share: '18%', value: '¥86,922', return: '-0.6%', positive: false },
  { name: '货币基金', share: '12%', value: '¥57,948', return: '+0.2%', positive: true },
  { name: '企业债 C', share: '10%', value: '¥48,290', return: '+1.5%', positive: true },
];

const AssetDetail = () => {
  return (
    <div className="p-8 max-w-7xl">
      <div className="flex justify-between items-start mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm text-gray-500">概览</span>
            <span className="text-gray-300">/</span>
            <span className="text-sm text-gray-500">稳健增长混合基金</span>
            <span className="text-gray-300">/</span>
            <span className="text-sm text-gray-700 font-medium">RGF-A</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">稳健增长混合基金</h1>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">混合基</span>
            <span className="text-xs text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">中低风险</span>
            <span className="text-xs text-green-600 bg-green-100 px-2 py-0.5 rounded-full">公募基金</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="搜索资产..."
              className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5"
            />
          </div>
          <button className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
            <Bell className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
            <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-bold text-sm">李</span>
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-gray-900">李建国</p>
              <p className="text-xs text-gray-500">高级合伙人</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black text-white rounded-3xl p-8 mb-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-gray-400 text-xs mb-2">当前总价值</p>
            <p className="text-4xl font-bold mb-2">¥ 482,900.00</p>
          </div>
          <div className="text-right space-y-2">
            <div>
              <p className="text-gray-400 text-xs">风险评级</p>
              <div className="flex items-center gap-1">
                <span className="text-yellow-400 text-sm">●</span>
                <span className="text-gray-300 text-xs">低风险</span>
              </div>
            </div>
            <div>
              <p className="text-gray-400 text-xs">成立以来</p>
              <p className="text-green-400 font-bold">+34.6%</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-white/5 rounded-2xl p-5">
            <div className="flex justify-between items-start mb-3">
              <div className="w-8 h-8 bg-blue-400 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                </div>
              </div>
              <span className="text-xs text-blue-300 bg-blue-900/50 px-2 py-0.5 rounded-full">年化</span>
            </div>
            <p className="text-blue-200 text-sm mb-1">年化收益率</p>
            <p className="text-2xl font-bold text-green-300">+6.48%</p>
          </div>

          <div className="bg-white/5 rounded-2xl p-5">
            <div className="flex justify-between items-start mb-3">
              <div className="w-8 h-8 bg-purple-400 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-purple-600 rounded-full flex items-center justify-center">
                  <Plus className="w-2.5 h-2.5 text-purple-400" />
                </div>
              </div>
              <span className="text-xs text-purple-300 bg-purple-900/50 px-2 py-0.5 rounded-full">累计</span>
            </div>
            <p className="text-purple-200 text-sm mb-1">累计收益</p>
            <p className="text-2xl font-bold text-green-300">+¥ 82,140</p>
          </div>

          <div className="bg-white/5 rounded-2xl p-5">
            <div className="flex justify-between items-start mb-3">
              <div className="w-8 h-8 bg-pink-400 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-pink-600 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                </div>
              </div>
              <span className="text-xs text-pink-300 bg-pink-900/50 px-2 py-0.5 rounded-full">最大</span>
            </div>
            <p className="text-pink-200 text-sm mb-1">最大回撤</p>
            <p className="text-2xl font-bold text-red-300">-3.21%</p>
          </div>

          <div className="bg-white/5 rounded-2xl p-5">
            <div className="flex justify-between items-start mb-3">
              <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-amber-600 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                </div>
              </div>
              <span className="text-xs text-amber-300 bg-amber-900/50 px-2 py-0.5 rounded-full">夏普</span>
            </div>
            <p className="text-amber-200 text-sm mb-1">Sharpe 比率</p>
            <p className="text-2xl font-bold text-amber-200">1.86</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-3xl p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-bold text-gray-900">累计收益走势</h2>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-300 rounded-full"></div>
                <span className="text-xs text-gray-500">年化收益率曲线</span>
              </div>
            </div>
          </div>
          <div className="h-64 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <defs>
                  <linearGradient id="colorPerformance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#86efac" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#86efac" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 11}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 11}} />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Line type="monotone" dataKey="年化收益率曲线" stroke="#86efac" strokeWidth={3} fill="url(#colorPerformance)" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-900">持仓明细</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              查看全部 →
            </button>
          </div>
          <div className="space-y-3">
            {holdings.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-400 text-sm border border-gray-100">
                    📈
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{item.name}</p>
                    <p className="text-xs text-gray-500">持仓占比 {item.share}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900 text-sm">{item.value}</p>
                  <p className={`text-xs font-medium ${item.positive ? 'text-green-600' : 'text-red-500'}`}>
                    {item.return}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-gray-100">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">对「稳健增长混合基金」进行操作</h2>
            <p className="text-xs text-gray-500">当前持有份额 386,220 份，申购费率 0.15%</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors">
              <ShoppingCart className="w-4 h-4" />
              买入
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-white text-gray-900 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
              <ArrowUpDown className="w-4 h-4" />
              卖出
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-white text-gray-900 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
              <ArrowUpRight className="w-4 h-4" />
              转换
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetDetail;
