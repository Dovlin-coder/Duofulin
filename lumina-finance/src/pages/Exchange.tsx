
import { Search, Bell, ArrowRightLeft, Plus, ChevronRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const exchangeRateData = [
  { time: '00:00', rate: 0.139 },
  { time: '04:00', rate: 0.1388 },
  { time: '08:00', rate: 0.1392 },
  { time: '12:00', rate: 0.1391 },
  { time: '16:00', rate: 0.1395 },
  { time: '20:00', rate: 0.1393 },
  { time: '23:59', rate: 0.1394 },
];

const quickContacts = [
  { name: '张三', avatar: '张', color: 'blue' },
  { name: 'Lily', avatar: 'L', color: 'purple' },
  { name: '王五', avatar: '王', color: 'pink' },
];

const Exchange = () => {
  return (
    <div className="p-8 max-w-7xl">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">全球货币兑换</h1>
          <p className="text-sm text-gray-500">零佣金费用，实时汇率结算。</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            <span className="text-xs text-gray-600">汇率每 15 秒更新一次</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl p-10 border border-gray-100">
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-400 text-sm">支付金额</span>
                <span className="text-gray-400 text-xs">余额: ¥142,500.00</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-gray-900">¥ 10,000</div>
                <div className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-xl">
                  <span className="text-lg font-bold">CNY</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>

            <div className="flex justify-center -my-4 relative z-10">
              <div className="w-12 h-12 bg-white rounded-full border-2 border-gray-200 flex items-center justify-center shadow-lg">
                <ArrowRightLeft className="w-5 h-5 text-gray-600" />
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-400 text-sm">预计获得</span>
                <span className="text-green-600 text-xs">手续费: 0.00% (限时免)</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-gray-900">$ 1,394.00</div>
                <div className="flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-xl">
                  <span className="text-lg font-bold">USD</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">实时汇率</span>
                <span className="text-gray-900 font-medium">1 CNY = 0.1394 USD</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">网络费用</span>
                <span className="text-gray-900 font-medium">免费</span>
              </div>
              <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
                <span className="text-gray-400">到账时间</span>
                <span className="text-green-600 font-medium">闪电到账 (&lt; 1分钟)</span>
              </div>
            </div>
          </div>

          <button className="w-full mt-8 py-4 bg-black text-white text-sm font-bold rounded-xl hover:bg-gray-800 transition-colors">
            确认兑换
          </button>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-8 border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-gray-900">CNY/USD 24H 趋势</h2>
              <div className="flex items-center gap-2">
                <ArrowRightLeft className="w-4 h-4 text-green-400" />
                <span className="text-green-500 text-sm font-medium">+0.42%</span>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={exchangeRateData}>
                  <defs>
                    <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#86efac" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#86efac" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 11}} />
                  <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Area type="monotone" dataKey="rate" stroke="#86efac" fillOpacity={1} fill="url(#colorRate)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-6">快捷转账联系人</h2>
            <div className="flex items-center gap-4">
              {quickContacts.map((contact, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                    contact.color === 'blue' ? 'bg-blue-500' : 
                    contact.color === 'purple' ? 'bg-purple-500' : 'bg-pink-500'
                  }`}>
                    {contact.avatar}
                  </div>
                  <span className="text-xs text-gray-600">{contact.name}</span>
                </div>
              ))}
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-dashed border-gray-300">
                  <Plus className="w-5 h-5 text-gray-400" />
                </div>
                <span className="text-xs text-gray-400">添加</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Exchange;

