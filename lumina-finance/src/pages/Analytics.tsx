import { Search, Bell, ChevronRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const monthlyData = [
  { month: '一月', 增长潜力: 120, 运营成本: 80, 日常支出: 200 },
  { month: '二月', 增长潜力: 190, 运营成本: 139, 日常支出: 210 },
  { month: '三月', 增长潜力: 180, 运营成本: 180, 日常支出: 225 },
  { month: '四月', 增长潜力: 210, 运营成本: 139, 日常支出: 200 },
  { month: '五月', 增长潜力: 150, 运营成本: 280, 日常支出: 218 },
  { month: '六月', 增长潜力: 220, 运营成本: 180, 日常支出: 250 },
  { month: '七月', 增长潜力: 180, 运营成本: 239, 日常支出: 221 },
  { month: '八月', 增长潜力: 240, 运营成本: 149, 日常支出: 229 },
  { month: '九月', 增长潜力: 210, 运营成本: 219, 日常支出: 263 },
  { month: '十月', 增长潜力: 230, 运营成本: 189, 日常支出: 278 },
  { month: '十一月', 增长潜力: 300, 运营成本: 139, 日常支出: 290 },
  { month: '十二月', 增长潜力: 380, 运营成本: 160, 日常支出: 300 },
];

const riskData = [
  { name: '低风险', value: 65, color: '#86efac' },
  { name: '中风险', value: 25, color: '#fde047' },
  { name: '高风险', value: 10, color: '#fca5a5' },
];

const expenseCategories = [
  { name: '软件订阅', percentage: 45, color: '#a78bfa' },
  { name: '人力资源', percentage: 30, color: '#f472b6' },
  { name: '市场营销', percentage: 15, color: '#86efac' },
  { name: '其他费用', percentage: 10, color: '#fde047' },
];

const Analytics = () => {
  return (
    <div className="p-8 max-w-7xl">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">财务趋势与 AI 预测</h1>
          <p className="text-sm text-gray-500">深度分析您的收支平衡、投资风险及增长潜力。</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl p-1">
            {['实时', '日线', '周线', '月线', '年线'].map((tab, idx) => (
              <button
                key={tab}
                className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  idx === 0 
                    ? 'bg-black text-white' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-gray-100 mb-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-1">收支平衡分析</h2>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 bg-green-300 rounded-full"></div>
                <span>增长潜力</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                <span>运营成本</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 bg-pink-400 rounded-full"></div>
                <span>日常支出</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500 mb-1">平均月增长率</p>
            <p className="text-2xl font-bold text-green-400">+22.4%</p>
          </div>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyData}>
              <defs>
                <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#86efac" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#86efac" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Line type="monotone" dataKey="增长潜力" stroke="#86efac" strokeWidth={3} fill="url(#colorGrowth)" dot={false} />
              <Line type="monotone" dataKey="运营成本" stroke="#a78bfa" strokeWidth={3} dot={false} />
              <Line type="monotone" dataKey="日常支出" stroke="#f472b6" strokeWidth={2} strokeDasharray="5 5" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-8 border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-900">投资风险分布</h2>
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
              <PieChart>
                <Pie
                  data={riskData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {riskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {riskData.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-gray-600">{item.name}</span>
                </div>
                <span className="text-sm font-bold text-gray-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-8 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-6">分类支出构成</h2>
            <div className="space-y-5">
              {expenseCategories.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">{item.name}</span>
                    <span className="text-sm font-bold text-gray-900">{item.percentage}%</span>
                  </div>
                  <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-1000"
                      style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-black text-white rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center">
                <div className="w-5 h-5 bg-yellow-600 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                </div>
              </div>
              <h2 className="text-lg font-bold">AI 优化建议</h2>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              分析显示您的软件订阅支出在上季度增长了 18%。建议整合 SaaS 服务，预计可为您每月节省 ¥5,000。
            </p>
            <button className="w-full py-3 bg-white text-black text-sm font-medium rounded-xl hover:bg-gray-100 transition-colors">
              应用优化建议
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
