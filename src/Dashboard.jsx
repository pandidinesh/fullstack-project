import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard({
  onLogout,
  goToCourses,
  goToMyLearning,
  goToProfile,
  goToSetting,
}) {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    users: 0,
    courses: 0,
  });

  // ✅ FETCH FROM DATABASE
  useEffect(() => {
    fetch("http://localhost:5000/dashboard")
      .then((res) => res.json())
      .then((data) => {
        setStats({
          users: data.users || 0,
          courses: data.courses || 0,
        });
      })
      .catch((err) => console.log("API Error:", err));
  }, []);

  // ✅ SAFE NAVIGATE FUNCTION
  const go = (path, fallback) => {
    if (path) navigate(path);
    else if (fallback) fallback();
  };

  return (
    <div className="flex h-screen bg-slate-100 font-sans">

      {/* ================= SIDEBAR ================= */}
      <aside className="w-56 bg-white flex flex-col py-6 px-3 shadow-sm shrink-0">

        <div className="flex items-center gap-2 mb-10 px-3">
          <span className="text-2xl">🎓</span>
          <span className="text-xl font-bold text-slate-800">
            EduTrack
          </span>
        </div>

        <nav className="flex flex-col gap-1 flex-1">

          {/* HOME */}
          <button
            onClick={() => go("/")}
            className="px-4 py-3 rounded-xl text-sm font-semibold bg-blue-50 text-blue-600 w-full text-left"
          >
            🏠 Home
          </button>

          {/* COURSES */}
          <button
            onClick={() => go("/courses", goToCourses)}
            className="px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50 w-full text-left"
          >
            🔍 Courses
          </button>

          {/* MY LEARNING */}
          <button
            onClick={() => go("/mylearning", goToMyLearning)}
            className="px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50 w-full text-left"
          >
            📖 My Learning
          </button>

          {/* PROFILE */}
          <button
            onClick={() => go("/profile", goToProfile)}
            className="px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50 w-full text-left"
          >
            👤 Profile
          </button>

          {/* SETTINGS */}
          <button
            onClick={() => go("/settings", goToSetting)}
            className="px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50 w-full text-left"
          >
            ⚙️ Settings
          </button>

        </nav>

        <div className="flex items-center gap-3 px-3 pt-5 border-t border-slate-100">

          <div
            onClick={onLogout}
            className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-white font-bold text-sm cursor-pointer"
          >
            D
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800">
              Pandi Dinesh
            </p>
            <p className="text-xs text-slate-400">
              Student
            </p>
          </div>

        </div>

      </aside>

      {/* ================= MAIN ================= */}
      <div className="flex-1 flex flex-col overflow-hidden">

        <header className="bg-white px-8 py-4 flex items-center justify-between shadow-sm">

          <div>
            <h1 className="text-xl font-bold text-slate-800">
              Welcome Back 👋
            </h1>
            <p className="text-sm text-slate-500">
              Continue your learning journey
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-2xl cursor-pointer">🔔</span>

            <div
              onClick={() => navigate("/profile")}
              className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white font-bold text-sm cursor-pointer"
            >
              P
            </div>
          </div>

        </header>

        {/* BODY */}
        <main className="flex-1 overflow-y-auto p-6">

          {/* 🔥 DB STATS */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

            <div className="bg-white p-5 rounded-2xl shadow-sm">
              <h3 className="text-2xl font-bold">{stats.users}</h3>
              <p className="text-sm text-slate-500">Users (DB)</p>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm">
              <h3 className="text-2xl font-bold">{stats.courses}</h3>
              <p className="text-sm text-slate-500">Courses (DB)</p>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm">
              <h3 className="text-2xl font-bold">248</h3>
              <p className="text-sm text-slate-500">Learning Hours</p>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm">
              <h3 className="text-2xl font-bold">14</h3>
              <p className="text-sm text-slate-500">Day Streak</p>
            </div>

          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">

            <h2 className="text-lg font-bold mb-5">
              Continue Learning
            </h2>

            <div className="space-y-5">

              <Progress title="React Full Stack Development" percent={75} />
              <Progress title="Java Programming" percent={50} />
              <Progress title="MySQL Database" percent={90} />

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}

/* ================= PROGRESS ================= */
function Progress({ title, percent }) {
  return (
    <div>
      <div className="flex justify-between">
        <p className="font-semibold">{title}</p>
        <span>{percent}%</span>
      </div>

      <div className="w-full h-2 bg-gray-200 rounded-full mt-2">
        <div
          className="h-2 rounded-full bg-blue-500"
          style={{ width: `${percent}%` }}
        ></div>
      </div>
    </div>
  );
}