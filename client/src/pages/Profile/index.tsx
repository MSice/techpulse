export default function Profile() {
  return (
    <div className="max-w-4xl">
      <h1 className="text-xl font-semibold mb-6">个人信息设置</h1>

      <div className="grid grid-cols-3 gap-6">
        {/* Left - Profile Card */}
        <div className="glass-card p-6 text-center">
          <div className="w-20 h-20 rounded-full mx-auto mb-4 bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 p-0.5">
            <div className="w-full h-full rounded-full bg-zinc-900 flex items-center justify-center text-2xl font-semibold">
              B
            </div>
          </div>
          <h3 className="font-medium">ByteDance</h3>
          <p className="text-sm text-zinc-500 mt-1">前端工程师</p>
          <p className="text-xs text-zinc-600 mt-0.5">3-5年经验</p>

          <div className="mt-4 pt-4 border-t border-white/6">
            <p className="text-xs text-zinc-500 mb-2">技术栈</p>
            <div className="flex flex-wrap gap-1.5 justify-center">
              {['React', 'TypeScript', 'Node.js'].map((tag) => (
                <span key={tag} className="px-2 py-0.5 rounded text-xs bg-indigo-500/10 text-indigo-400">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right - Edit Form */}
        <div className="col-span-2 glass-card p-6">
          <h2 className="text-sm font-medium text-zinc-400 mb-4">基本信息</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-zinc-500 mb-1.5">昵称</label>
              <input
                type="text"
                defaultValue="ByteDance"
                className="w-full px-4 py-2.5 rounded-lg text-sm outline-none transition-all focus:ring-2 focus:ring-indigo-500/40"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)' }}
              />
            </div>
            <div>
              <label className="block text-sm text-zinc-500 mb-1.5">职位</label>
              <select
                defaultValue="frontend"
                className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <option value="frontend">前端工程师</option>
                <option value="backend">后端工程师</option>
                <option value="fullstack">全栈工程师</option>
                <option value="devops">DevOps 工程师</option>
                <option value="ai">AI/ML 工程师</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-zinc-500 mb-1.5">工作年限</label>
              <select
                defaultValue="3-5"
                className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <option value="0-1">0-1年</option>
                <option value="1-3">1-3年</option>
                <option value="3-5">3-5年</option>
                <option value="5-10">5-10年</option>
                <option value="10+">10年以上</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-zinc-500 mb-1.5">技术栈标签</label>
              <div
                className="flex flex-wrap gap-2 p-3 rounded-lg min-h-[44px]"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                {['React', 'TypeScript', 'Node.js'].map((tag) => (
                  <span key={tag} className="flex items-center gap-1 px-2.5 py-1 rounded-md text-xs bg-indigo-500/15 text-indigo-400">
                    {tag}
                    <span className="cursor-pointer hover:text-white">×</span>
                  </span>
                ))}
                <input
                  type="text"
                  placeholder="+ 添加标签..."
                  className="flex-1 min-w-[100px] bg-transparent text-sm outline-none text-zinc-400 placeholder:text-zinc-600"
                />
              </div>
            </div>

            <button className="px-6 py-2.5 rounded-lg text-sm font-medium text-white gradient-btn">
              ✦ 保存修改
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
