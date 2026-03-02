import { useState } from 'react';
import { Zap } from 'lucide-react';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen aurora-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div
          className="rounded-2xl p-8"
          style={{
            background: 'rgba(9, 9, 11, 0.8)',
            backdropFilter: 'blur(20px) saturate(180%)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
          }}
        >
          <div className="flex items-center justify-center gap-2 mb-8">
            <Zap className="w-6 h-6 text-indigo-400" />
            <span className="text-xl font-semibold gradient-text">TechPulse</span>
          </div>

          <div className="flex mb-6 rounded-lg overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 text-sm font-medium transition-colors ${
                isLogin ? 'bg-indigo-500 text-white' : 'text-zinc-400'
              }`}
            >
              登 录
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 text-sm font-medium transition-colors ${
                !isLogin ? 'bg-indigo-500 text-white' : 'text-zinc-400'
              }`}
            >
              注 册
            </button>
          </div>

          <div className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm text-zinc-400 mb-1.5">昵称</label>
                <input
                  type="text"
                  placeholder="请输入昵称"
                  className="w-full px-4 py-2.5 rounded-lg text-sm outline-none transition-all focus:ring-2 focus:ring-indigo-500/40"
                  style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)' }}
                />
              </div>
            )}
            <div>
              <label className="block text-sm text-zinc-400 mb-1.5">邮箱</label>
              <input
                type="email"
                placeholder="hello@tech.com"
                className="w-full px-4 py-2.5 rounded-lg text-sm outline-none transition-all focus:ring-2 focus:ring-indigo-500/40"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)' }}
              />
            </div>
            <div>
              <label className="block text-sm text-zinc-400 mb-1.5">密码</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-lg text-sm outline-none transition-all focus:ring-2 focus:ring-indigo-500/40"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)' }}
              />
            </div>

            <button className="w-full py-2.5 rounded-lg text-sm font-medium text-white gradient-btn">
              ✦ {isLogin ? '登录' : '注册'}
            </button>

            {isLogin && (
              <p className="text-center text-xs text-zinc-600 cursor-pointer hover:text-zinc-400 transition-colors">
                忘记密码？
              </p>
            )}
          </div>
        </div>

        <p className="text-center mt-6 text-sm gradient-text opacity-80">
          掌握前沿技术，从每日推送开始
        </p>
      </div>
    </div>
  );
}
