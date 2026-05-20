
import { Search, Bell, Download, Plus, Filter, ChevronLeft, ChevronRight } from 'lucide-react';

const transactions = [
  { 
    id: '1',
    date: '2026-05-08 14:32', 
    name: 'Apple Store 订阅', 
    type: '软件服务', 
    typeColor: 'purple',
    status: '已完成', 
    statusColor: 'green',
    amount: '-¥ 128.00', 
    amountColor: 'red',
    icon: '📱'
  },
  { 
    id: '2',
    date: '2026-05-07 09:15', 
    name: '月度薪资发放', 
    type: '薪资', 
    typeColor: 'blue',
    status: '已完成', 
    statusColor: 'green',
    amount: '+¥ 45,000.00', 
    amountColor: 'green',
    icon: '💰'
  },
  { 
    id: '3',
    date: '2026-05-07 18:45', 
    name: '盒马鲜生 (静安店)', 
    type: '日常消费', 
    typeColor: 'amber',
    status: '处理中', 
    statusColor: 'gray',
    amount: '-¥ 342.50', 
    amountColor: 'red',
    icon: '🛒'
  },
  { 
    id: '4',
    date: '2026-05-06 12:00', 
    name: '转账至 投资账户', 
    type: '投资转账', 
    typeColor: 'pink',
    status: '已完成', 
    statusColor: 'green',
    amount: '-¥ 10,000.00', 
    amountColor: 'red',
    icon: '💳'
  },
];

const Transactions = () => {
  return (
    <div className="p-8 max-w-7xl">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">交易历史记录</h1>
          <p className="text-sm text-gray-500">在这里可以筛选、查看和导出您的所有财务往来。</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-black text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors">
            <Download className="w-4 h-4" />
            导出报表
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-3xl p-6 border border-gray-100">
          <p className="text-gray-400 text-xs mb-2">本月总流入</p>
          <p className="text-2xl font-bold text-green-600">¥ 158,200.00</p>
        </div>
        <div className="bg-white rounded-3xl p-6 border border-gray-100">
          <p className="text-gray-400 text-xs mb-2">本月总流出</p>
          <p className="text-2xl font-bold text-pink-500">¥ 42,910.00</p>
        </div>
        <div className="bg-white rounded-3xl p-6 border border-gray-100">
          <p className="text-gray-400 text-xs mb-2">平均单客价</p>
          <p className="text-2xl font-bold text-gray-900">¥ 2,840.00</p>
        </div>
        <div className="bg-white rounded-3xl p-6 border border-gray-100">
          <p className="text-gray-400 text-xs mb-2">待结算交易</p>
          <p className="text-2xl font-bold text-blue-600">12 笔</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-gray-100 mb-6">
        <div className="flex justify-between items-center gap-4">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="搜索商家、备注或ID..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-3 bg-gray-50 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
              全部分类
              <ChevronRight className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-2 px-4 py-3 bg-gray-50 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
              所有账户
              <ChevronRight className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-2 px-4 py-3 bg-gray-50 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden">
        <div className="px-8 py-4 border-b border-gray-50">
          <div className="grid grid-cols-6 gap-4 text-xs text-gray-400 font-medium">
            <div>交易日期</div>
            <div className="col-span-2">交易明细</div>
            <div>分类</div>
            <div>状态</div>
            <div className="text-right">金额</div>
          </div>
        </div>
        
        <div className="divide-y divide-gray-50">
          {transactions.map((tx) => (
            <div key={tx.id} className="px-8 py-6 hover:bg-gray-50 transition-colors">
              <div className="grid grid-cols-6 gap-4 items-center">
                <div className="text-sm text-gray-500">{tx.date}</div>
                <div className="col-span-2 flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-lg">
                    {tx.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{tx.name}</p>
                    <p className="text-xs text-gray-400">ID: TX{tx.id.padStart(8, '0')}</p>
                  </div>
                </div>
                <div>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    tx.typeColor === 'purple' ? 'bg-purple-100 text-purple-700' :
                    tx.typeColor === 'blue' ? 'bg-blue-100 text-blue-700' :
                    tx.typeColor === 'amber' ? 'bg-amber-100 text-amber-700' :
                    'bg-pink-100 text-pink-700'
                  }`}>
                    {tx.type}
                  </span>
                </div>
                <div>
                  <span className={`inline-flex items-center gap-1 text-xs font-medium ${
                    tx.statusColor === 'green' ? 'text-green-600' : 'text-gray-500'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      tx.statusColor === 'green' ? 'bg-green-500' : 'bg-gray-400'
                    }`}></span>
                    {tx.status}
                  </span>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-bold ${
                    tx.amountColor === 'green' ? 'text-green-600' : 'text-red-500'
                  }`}>
                    {tx.amount}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="px-8 py-6 border-t border-gray-50 flex items-center justify-between">
          <p className="text-xs text-gray-400">显示第 1 到 4 条，共 2,421 条记录</p>
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-50 text-gray-400 hover:bg-gray-100 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-black text-white">
              1
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-white text-gray-600 hover:bg-gray-50 transition-colors">
              2
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-white text-gray-600 hover:bg-gray-50 transition-colors">
              3
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transactions;

