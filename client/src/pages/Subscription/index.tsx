import { useState } from 'react';

const TOPICS = [
  { id: 'frontend', icon: '⚛', name: '前端框架', desc: 'React, Vue, Svelte...' },
  { id: 'backend', icon: '⚙', name: '后端开发', desc: 'Node, Go, Rust...' },
  { id: 'ai', icon: '🤖', name: 'AI / ML', desc: 'LLM, RAG, Agent...' },
  { id: 'cloud', icon: '☁', name: '云原生', desc: 'K8s, Docker, Serverless...' },
  { id: 'devops', icon: '🔧', name: 'DevOps', desc: 'CI/CD, IaC, Monitor...' },
  { id: 'database', icon: '🗄', name: '数据库', desc: 'PG, Mongo, Redis...' },
  { id: 'mobile', icon: '📱', name: '移动开发', desc: 'RN, Flutter, Swift...' },
  { id: 'security', icon: '🔒', name: '安全', desc: '渗透, 加密, 零信任...' },
  { id: 'web3', icon: '🌐', name: 'Web3', desc: '区块链, DeFi...' },
];

export default function Subscription() {
  const [selectedTopics, setSelectedTopics] = useState<string[]>(['frontend', 'ai', 'database']);
  const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'monthly'>('daily');

  const toggleTopic = (id: string) => {
    setSelectedTopics((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-4xl">
      <h1 className="text-xl font-semibold mb-6">订阅偏好设置</h1>

      <div className="glass-card p-6 mb-6">
        <h2 className="text-sm font-medium text-zinc-400 mb-4">选择你感兴趣的技术领域</h2>
        <div className="grid grid-cols-3 gap-3">
          {TOPICS.map((topic) => {
            const isSelected = selectedTopics.includes(topic.id);
            return (
              <button
                key={topic.id}
                onClick={() => toggleTopic(topic.id)}
                className={`p-4 rounded-xl text-left transition-all hover:scale-[1.02] ${
                  isSelected
                    ? 'bg-indigo-500/10 border border-indigo-500/30'
                    : 'bg-white/3 border border-white/6 hover:border-white/10'
                }`}
              >
                <div className="text-lg mb-1">{topic.icon}</div>
                <div className="text-sm font-medium mb-0.5">{topic.name}</div>
                <div className="text-xs text-zinc-500">{topic.desc}</div>
                {isSelected && (
                  <div className="text-xs text-indigo-400 mt-2">✅ 已选</div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="glass-card p-6 mb-6">
        <h2 className="text-sm font-medium text-zinc-400 mb-4">推送配置</h2>

        <div className="mb-4">
          <label className="block text-sm text-zinc-500 mb-2">推送频率</label>
          <div className="flex gap-2">
            {(['daily', 'weekly', 'monthly'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFrequency(f)}
                className={`px-4 py-2 rounded-lg text-sm transition-all ${
                  frequency === f
                    ? 'gradient-btn text-white'
                    : 'bg-white/5 text-zinc-400 hover:bg-white/8'
                }`}
              >
                {f === 'daily' ? '每 日' : f === 'weekly' ? '每 周' : '每 月'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-4 mb-4">
          <div>
            <label className="block text-sm text-zinc-500 mb-1.5">推送时间</label>
            <select
              defaultValue="09:00"
              className="px-4 py-2.5 rounded-lg text-sm outline-none"
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              {Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`).map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          {frequency === 'weekly' && (
            <div>
              <label className="block text-sm text-zinc-500 mb-1.5">推送日</label>
              <select
                defaultValue="1"
                className="px-4 py-2.5 rounded-lg text-sm outline-none"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                {['周日', '周一', '周二', '周三', '周四', '周五', '周六'].map((d, i) => (
                  <option key={i} value={i}>{d}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <label className="text-sm text-zinc-500">启用推送</label>
          <div className="w-10 h-5 rounded-full bg-indigo-500 relative cursor-pointer">
            <div className="absolute right-0.5 top-0.5 w-4 h-4 rounded-full bg-white transition-all" />
          </div>
          <span className="text-xs text-zinc-500">已开启</span>
        </div>
      </div>

      <button className="px-6 py-2.5 rounded-lg text-sm font-medium text-white gradient-btn">
        ✦ 保存设置
      </button>
    </div>
  );
}
