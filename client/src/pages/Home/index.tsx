export default function Home() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">
        Good morning, ByteDance <span className="gradient-text">✦</span>
      </h1>

      {/* Bento Grid - Stats Row */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: '已推送', value: '12 篇', icon: '📊' },
          { label: '订阅主题', value: '5 个', icon: '📋' },
          { label: '下次推送', value: '明天 09:00', icon: '🕐' },
          { label: '连续阅读', value: '7 天', icon: '🔥' },
        ].map((stat) => (
          <div key={stat.label} className="glass-card p-4 hover:scale-[1.01] transition-transform cursor-default">
            <div className="text-lg mb-1">{stat.icon}</div>
            <div className="text-xs text-zinc-500 mb-1">{stat.label}</div>
            <div className="text-lg font-semibold">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Bento Grid - Content Row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="col-span-2 glass-card p-5">
          <h2 className="text-sm font-medium text-zinc-400 mb-4">最新推送</h2>
          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-white/3 hover:bg-white/5 transition-colors cursor-pointer">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium">前端技术周报 · 3月第1周</span>
                <span className="text-xs text-zinc-500">3月1日</span>
              </div>
              <p className="text-xs text-zinc-500">React 19 正式发布，新增编译器优化...</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="w-2 h-2 rounded-full bg-indigo-400 pulse-dot" />
                <span className="text-xs text-indigo-400">未读</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white/3 hover:bg-white/5 transition-colors cursor-pointer">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium">AI/ML 技术动态 · 3月第1周</span>
                <span className="text-xs text-zinc-500">3月1日</span>
              </div>
              <p className="text-xs text-zinc-500">DeepSeek-V4 发布，多模态能力大幅提升...</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs text-zinc-600">已读</span>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-5">
          <h2 className="text-sm font-medium text-zinc-400 mb-4">技术趋势</h2>
          <div className="space-y-2">
            {['React 19', 'AI Agent', 'Rust', 'Bun', 'WASM'].map((tech, i) => (
              <div key={tech} className="flex items-center justify-between text-sm">
                <span className="text-zinc-300">{i + 1}. {tech}</span>
                <div className="w-16 h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-500"
                    style={{ width: `${100 - i * 15}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bento Grid - Bottom Row */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass-card p-5">
          <h2 className="text-sm font-medium text-zinc-400 mb-3">AI 智能建议</h2>
          <p className="text-xs text-zinc-500 leading-relaxed">
            基于你的技术栈，推荐关注 <span className="text-indigo-400">Rust</span> 和{' '}
            <span className="text-indigo-400">WebAssembly</span> 的最新动态
          </p>
        </div>
        <div className="col-span-2 glass-card p-5">
          <h2 className="text-sm font-medium text-zinc-400 mb-3">技术标签云</h2>
          <div className="flex flex-wrap gap-2">
            {['React', 'AI Agent', 'Rust', 'Bun', 'K8s', 'Edge Computing', 'RAG', 'Deno 2', 'WebAssembly'].map(
              (tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-md text-xs bg-white/5 text-zinc-400 hover:bg-white/8 hover:text-zinc-200 transition-colors cursor-pointer"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
