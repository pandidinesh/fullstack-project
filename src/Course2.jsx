import React from "react";

export default function CourseDetail({
  goToDashboard,
  goToCourses,
  goToMyLearning,
  goToProfile,
  goToSetting,
}) {
  return (
    <div className="bg-slate-100 h-screen overflow-hidden">
      <div className="flex h-screen">

        {/* Sidebar */}
        <aside className="w-56 bg-white flex flex-col py-6 px-3 shadow-sm shrink-0">
          <div className="flex items-center gap-2 mb-10 px-3">
            <span className="text-2xl">🎓</span>
            <span className="text-xl font-bold text-slate-800">EduTrack</span>
          </div>

          <nav className="flex flex-col gap-1 flex-1">
            <button onClick={goToDashboard}>🏠 Home</button>

<nav className="flex flex-col gap-2 flex-1">

  <button
    onClick={goToDashboard}
    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50 w-full text-left transition"
  >
    🏠 Home
  </button>

  <button
    onClick={goToCourses}
    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold bg-blue-50 text-blue-600 w-full text-left transition"
  >
    🔍 Courses
  </button>

  <button
    onClick={goToMyLearning}
    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50 w-full text-left transition"
  >
    📖 My Learning
  </button>

  <button
    onClick={goToProfile}
    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50 w-full text-left transition"
  >
    👤 Profile
  </button>

  <button
    onClick={goToSetting}
    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50 w-full text-left transition"
  >
    ⚙️ Settings
  </button>

</nav>          </nav>

          <div className="flex items-center gap-3 px-3 pt-5 border-t border-slate-100">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-white font-bold text-sm">
              S
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">Sarah Johnson</p>
              <p className="text-xs text-slate-400">Pro Student</p>
            </div>
          </div>
          
        </aside>
        

        {/* Main */}
        <div className="flex-1 flex flex-col overflow-hidden">

          {/* Header */}
          <header className="bg-white px-8 py-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
            <span
  onClick={goToCourses}
  className="text-slate-500 text-xl font-bold cursor-pointer"
>
  ←
</span>
              <span className="text-lg font-bold text-slate-800">EduTrack</span>
            </div>

            <div className="flex items-center gap-4">
              <button className="text-slate-500 text-xl">⎯</button>
              <div className="relative">
                <span className="text-2xl">🔔</span>
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              </div>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-white font-bold text-sm">
                S
              </div>
            </div>
          </header>

          {/* Body */}
          <main className="flex-1 overflow-y-auto px-8 py-6">
            <div className="max-w-5xl mx-auto grid grid-cols-3 gap-6">

              {/* LEFT */}
              <div className="col-span-2 flex flex-col gap-5">

                {/* Hero */}
                <div className="relative rounded-2xl overflow-hidden shadow-sm h-[280px]">
                  <img
                    src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80"
                    alt="Course"
                    className="w-full h-full object-cover"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                  <div className="absolute inset-0 bg-black/40"></div>

                  <span className="absolute top-4 left-4 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    STEM
                  </span>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg cursor-pointer">
                      <span className="text-2xl ml-1">▶</span>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 px-5 pb-5">
                    <h1 className="text-white text-xl font-bold">
                      Advanced Quantum Computing and Algorithmic Structures
                    </h1>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <Stat icon="⏱" value="24h 45m" label="Duration" />
                  <Stat icon="📋" value="12 Modules" label="Lessons" />
                  <Stat icon="⭐" value="4.9 (2k)" label="Rating" color="text-yellow-400" />
                </div>

                {/* About */}
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h2 className="font-bold mb-3">About this course</h2>
                  <p className="text-sm text-slate-500 mb-2">
                    Dive deep into quantum computing concepts including qubits, superposition and entanglement.
                  </p>
                  <p className="text-sm text-slate-500">
                    Designed for developers and physics students to master next-gen computing.
                  </p>
                </div>

              </div>

              {/* RIGHT */}
              <div className="flex flex-col gap-5">

                {/* Price */}
                <div className="bg-white rounded-2xl p-5 shadow-sm">
                  <div className="flex gap-3 items-center">
                    <span className="text-3xl font-bold">$199.99</span>
                    <span className="line-through text-slate-400">$449.99</span>
                    <span className="text-xs bg-red-50 text-red-500 px-2 py-1 rounded">
                      55% OFF
                    </span>
                  </div>

                  <button className="w-full bg-blue-600 text-white py-3 rounded-xl mt-4">
                    Buy Now
                  </button>

                  <button className="w-full border border-blue-600 text-blue-600 py-3 rounded-xl mt-2">
                    Add to Cart
                  </button>
                </div>

                {/* Instructor */}
                <div className="bg-white rounded-2xl p-5 shadow-sm">
                  <h2 className="font-bold mb-3">Instructor</h2>

                  <div className="flex gap-3 items-center">
                    <img
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80"
                      className="w-14 h-14 rounded-full object-cover"
                      alt="instructor"
                      onError={(e) => (e.target.style.display = "none")}
                    />
                    <div>
                      <p className="font-bold text-sm">Dr. Elena Rostova</p>
                      <p className="text-xs text-blue-500">Quantum Expert</p>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

/* reusable component */
function Stat({ icon, value, label, color }) {
  return (
    <div className="bg-white rounded-2xl p-4 flex flex-col items-center shadow-sm">
      <span className={`text-2xl ${color || "text-blue-500"}`}>{icon}</span>
      <p className="font-bold">{value}</p>
      <p className="text-xs text-slate-400">{label}</p>
    </div>
  );
}