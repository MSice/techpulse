import { useState } from 'react';

const MOCK_NOTIFICATIONS = [
  { id: '1', title: '前端技术周报', period: '3月第1周', date: '3月1日', summary: 'React 19 正式发布带来编译器级别优化；Vite 6 支持 Environment API...', topics: ['前端', '框架'], isRead: false },
  { id: '2', title: 'AI/ML 技术动态', period: '3月第1周', date: '3月1日', summary: 'DeepSeek-V4 开源发布；LangChain 重大更新支持 Multi-Agent 架构...', topics: ['AI', '大模型'], isRead: false },
  { id: '3', title: '数据库技术周报', period: '2月第4周', date: '2月22日', summary: 'PostgreSQL 17 新特性解读；MongoDB 8.0 性能提升...', topics: ['数据库'], isRead: true },
  { id: '4', title: '云原生周报', period: '2月第4周', date: '2月20日', summary: 'K8s 1.30 发布；Serverless 架构最佳实践更新...', topics: ['云原生'], isRead: true },
];

export default function Notifications() {
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [selectedId, setSelectedId] = useState<string>('1');

  const filtered = MOCK_NOTIFICATIONS.filter((n) => {
    if (filter === 'unread') return !n.isRead;
    if (filter === 'read') return n.isRead;
    return true;
  });

  const selected = MOCK_NOTIFICATIONS.find((n) => n.id === selectedId);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">通知中心</h1>
        <button className="px-3 py-1.5 rounded-lg text-xs bg-white/5 text-zinc-400 hover:bg-white/8 transition-colors">
          ✓ 全部已读
        </button>
      </div>

      <div className="flex gap-2 mb-4">
        {(['all', 'unread', 'read'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${
              filter === f ? 'bg-indigo-500/15 text-indigo-400' : 'bg-white/5 text-zinc-500'
            }`}
          >
            {f === 'all' ? `全部 ${MOCK_NOTIFICATIONS.length}` : f === 'unread' ? `未读 ${MOCK_NOTIFICATIONS.filter((n) => !n.isRead).length}` : `已读 ${MOCK_NOTIFICATIONS.filter((n) => n.isRead).length}`}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-5 gap-4" style={{ height: 'calc(100vh - 220px)' }}>
        {/* Left - List */}
        <div className="col-span-2 glass-card overflow-y-auto">
          {filtered.map((n) => (
            <button
              key={n.id}
              onClick={() => setSelectedId(n.id)}
              className={`w-full text-left p-4 border-b border-white/4 transition-colors ${
                selectedId === n.id ? 'bg-white/5 border-l-2 border-l-indigo-500' : 'hover:bg-white/3'
              }`}
            >
              <div className="flex items-start gap-2">
                <span className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${n.isRead ? 'border border-zinc-600' : 'bg-indigo-400 pulse-dot'}`} />
                <div className="min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium truncate">{n.title}</span>
                    <span className="text-xs text-zinc-600 shrink-0 ml-2">{n.date}</span>
                  </div>
                  <p className="text-xs text-zinc-600 mt-0.5">{n.period}</p>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">{n.summary}</p>
                  <div className="flex gap-1.5 mt-2">
                    {n.topics.map((t) => (
                      <span key={t} className="px-1.5 py-0.5 rounded text-[10px] bg-white/5 text-zinc-500">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Right - Preview */}
        <div className="col-span-3 glass-card p-6 overflow-y-auto">
          {selected ? (
            <div>
              <h2 className="text-lg font-semibold mb-1">{selected.title}</h2>
              <p className="text-sm text-zinc-500 mb-4">{selected.period}</p>
              <hr className="border-white/6 mb-4" />
              <p className="text-sm text-zinc-400 leading-relaxed mb-6">{selected.summary}</p>
              <button className="px-4 py-2 rounded-lg text-sm gradient-btn text-white">
                查看完整报告 →
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-zinc-600 text-sm">
              选择一条通知查看详情
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
