import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Preview() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="max-w-3xl mx-auto">
      <button
        onClick={() => navigate('/notifications')}
        className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-300 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        返回通知中心
      </button>

      <div className="glass-card overflow-hidden">
        {/* Header */}
        <div className="aurora-bg p-8 text-center">
          <h1 className="text-2xl font-bold text-white mb-2">TechPulse 技术周报</h1>
          <p className="text-sm text-white/70">2026年3月第1周 · 前端技术</p>
          <div className="flex gap-2 justify-center mt-4">
            <span className="px-2.5 py-1 rounded-md text-xs bg-white/15 text-white/80">前端</span>
            <span className="px-2.5 py-1 rounded-md text-xs bg-white/15 text-white/80">框架</span>
          </div>
        </div>

        <div className="p-8 space-y-8">
          {/* Key Points */}
          <section>
            <h2 className="text-sm font-medium text-zinc-400 mb-3">📌 本周要点</h2>
            <div className="rounded-xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
              {['React 19 正式发布，引入 React Compiler', 'Vite 6 发布，全新 Environment API', 'Bun 1.2 支持 S3 对象存储 API'].map((point, i) => (
                <div key={i} className="flex items-start gap-3 p-3 border-b border-white/4 last:border-b-0">
                  <span className="gradient-text text-sm">✦</span>
                  <span className="text-sm text-zinc-300">{point}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Trends */}
          <section>
            <h2 className="text-sm font-medium text-zinc-400 mb-3">🔥 前沿技术动态</h2>
            <div className="text-sm text-zinc-400 leading-relaxed">
              <p className="mb-2">
                <strong className="text-zinc-200">React 19 & React Compiler</strong>
              </p>
              <p>
                React 19 带来了革命性的编译器优化。React Compiler 能够自动分析组件依赖关系，智能处理 memo、useMemo、useCallback，开发者无需手动优化即可获得最佳性能。
              </p>
            </div>
          </section>

          {/* Resources */}
          <section>
            <h2 className="text-sm font-medium text-zinc-400 mb-3">📚 推荐学习资源</h2>
            <div className="rounded-xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
              {[
                { title: 'React 19 官方迁移指南', url: 'react.dev' },
                { title: 'Vite 6 新特性详解', url: 'vitejs.dev' },
                { title: 'TypeScript 5.7 发布说明', url: 'typescriptlang.org' },
              ].map((res, i) => (
                <div key={i} className="flex items-center justify-between p-3 border-b border-white/4 last:border-b-0 hover:bg-white/3 transition-colors cursor-pointer">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">📄</span>
                    <span className="text-sm text-zinc-300">{res.title}</span>
                  </div>
                  <span className="text-xs text-zinc-600">→ {res.url}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Videos */}
          <section>
            <h2 className="text-sm font-medium text-zinc-400 mb-3">🎬 推荐学习视频</h2>
            <div className="grid grid-cols-3 gap-3">
              {[
                { title: 'React 19 新特性实战', duration: '15:30' },
                { title: 'Vite 6 深度解析', duration: '22:10' },
                { title: 'TS 5.7 类型体操', duration: '18:45' },
              ].map((video) => (
                <div key={video.title} className="rounded-xl overflow-hidden cursor-pointer hover:scale-[1.03] transition-transform" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="h-24 bg-gradient-to-br from-indigo-900 to-purple-900 flex items-center justify-center">
                    <span className="text-2xl">▶</span>
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-medium truncate">{video.title}</p>
                    <p className="text-xs text-zinc-600 mt-0.5">{video.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <hr className="border-white/6" />
          <p className="text-xs text-zinc-600 text-center">
            由 TechPulse AI 自动生成 · 2026年3月1日 · 基于通义千问
          </p>
        </div>
      </div>
    </div>
  );
}
