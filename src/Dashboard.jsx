import React from "react";

function Progress({ title, percent, color }) {
  return (
    <div>
      <div className="flex justify-between">
        <p className="font-semibold text-slate-700">{title}</p>
        <span className="text-sm text-slate-500">{percent}%</span>
      </div>
      <div className="w-full h-2 bg-gray-200 rounded-full mt-2">
        <div className={`h-2 rounded-full ${color}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export default function Dashboard({
  role,
  goToCourses,
  goToMyLearning,
  goToProfile,
  goToSetting,
  goToCreateCourse,
}){
  return (
    <div className="flex h-screen bg-slate-100 font-sans">

      {/* ── SIDEBAR ── */}
      <aside className="w-56 bg-white flex flex-col py-6 px-3 shadow-sm shrink-0">

        <div className="flex items-center gap-2 mb-10 px-3">
          <span className="text-2xl">🎓</span>
          <span className="text-xl font-bold text-slate-800">EduTrack</span>
        </div>

        <nav className="flex flex-col gap-1 flex-1">

          <button type="button"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold bg-blue-50 text-blue-600 w-full text-left">
            🏠 Home
          </button>

          <button type="button" onClick={goToCourses}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50 w-full text-left transition">
            🔍 Courses
          </button>

          <button type="button" onClick={goToMyLearning}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50 w-full text-left transition">
            📖 My Learning
          </button>

          <button type="button" onClick={goToProfile}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50 w-full text-left transition">
            👤 Profile
          </button>

          <button type="button" onClick={goToSetting}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50 w-full text-left transition">
            ⚙️ Settings
          </button>

        </nav>

        {/* USER — no logout button */}
        <div className="flex items-center gap-3 px-3 pt-5 border-t border-slate-100">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
            D
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">Pandi Dinesh</p>
            <p className="text-xs text-slate-400">Student</p>
          </div>
        </div>

      </aside>

      {/* ── MAIN ── */}
      <div className="flex-1 flex flex-col overflow-hidden">

        <header className="bg-white px-8 py-4 flex items-center justify-between shadow-sm">
          <div>
            <h1 className="text-xl font-bold text-slate-800">Welcome Back 👋</h1>
            <p className="text-sm text-slate-500">Continue your learning journey</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-2xl cursor-pointer">🔔</span>
            <div onClick={goToProfile}
              className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white font-bold text-sm cursor-pointer"
              title="Profile">
              P
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white p-5 rounded-2xl shadow-sm">
              <h3 className="text-2xl font-bold text-slate-800">12</h3>
              <p className="text-sm text-slate-500">Courses Completed</p>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-sm">
              <h3 className="text-2xl font-bold text-slate-800">8</h3>
              <p className="text-sm text-slate-500">Certificates</p>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-sm">
              <h3 className="text-2xl font-bold text-slate-800">248</h3>
              <p className="text-sm text-slate-500">Learning Hours</p>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-sm">
              <h3 className="text-2xl font-bold text-slate-800">14</h3>
              <p className="text-sm text-slate-500">Day Streak</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold mb-5 text-slate-800">Continue Learning</h2>
            <div className="space-y-5">
              <Progress title="React Full Stack Development" percent={75} color="bg-blue-500" />
              <Progress title="Java Programming" percent={50} color="bg-green-500" />
              <Progress title="MySQL Database" percent={90} color="bg-purple-500" />
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}