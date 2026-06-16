import React, { useState, useEffect } from "react";
import { Plus } from "lucide-react";

export default function Courses({
  goToCreateCourse,
  goToDashboard,
  goToCourses,
  goToMyLearning,
  goToProfile,
  goToSetting,
}) {
  const [courses, setCourses] = useState([]);
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  /* ================= FETCH FROM DB ================= */
  useEffect(() => {
    fetch("http://localhost:5000/courses")
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch((err) => console.log(err));
  }, []);

  const filteredCourses = courses.filter((course) => {
    const matchCategory =
      activeFilter === "ALL" || course.category === activeFilter;

    const matchSearch =
      course.title?.toLowerCase().includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div className="flex h-screen bg-slate-100">

      {/* SIDEBAR (UNCHANGED) */}
      <aside className="w-56 bg-white flex flex-col py-6 px-3 shadow-sm shrink-0">
        <div className="flex items-center gap-2 mb-10 px-3">
          <span className="text-2xl">🎓</span>
          <span className="text-xl font-bold text-slate-800">
            EduTrack
          </span>
        </div>

        <nav className="flex flex-col gap-1 flex-1">

          <button onClick={goToDashboard} className="px-4 py-3 rounded-xl text-sm">
            🏠 Home
          </button>

          <button onClick={goToCourses} className="px-4 py-3 rounded-xl text-sm bg-blue-50 text-blue-600">
            🔍 Courses
          </button>

          <button onClick={goToMyLearning} className="px-4 py-3 rounded-xl text-sm">
            📖 My Learning
          </button>

          <button onClick={goToProfile} className="px-4 py-3 rounded-xl text-sm">
            👤 Profile
          </button>

          <button onClick={goToSetting} className="px-4 py-3 rounded-xl text-sm">
            ⚙️ Settings
          </button>

        </nav>
      </aside>

      {/* MAIN */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* HEADER */}
        <div className="p-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Explore Courses</h1>

          <button
            onClick={goToCreateCourse}
            className="bg-blue-600 text-white px-5 py-3 rounded-xl flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Course
          </button>
        </div>

        {/* SEARCH */}
        <div className="flex gap-3 px-6 mb-6">
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 p-3 border rounded-xl"
          />

          {["ALL", "DESIGN", "TECH", "BUSINESS"].map((type) => (
            <button
              key={type}
              onClick={() => setActiveFilter(type)}
              className={`px-4 py-2 rounded-xl ${
                activeFilter === type ? "bg-slate-800 text-white" : "bg-white border"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* COURSES */}
        <div className="grid grid-cols-3 gap-6 px-6 overflow-y-auto">

          {filteredCourses.length === 0 ? (
            <p>No courses found 😢</p>
          ) : (
            filteredCourses.map((course, i) => (
              <div key={i} className="bg-white p-5 rounded-2xl shadow">
                <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded">
                  {course.category}
                </span>

                <h2 className="font-bold mt-3">{course.title}</h2>
                <p className="text-sm">{course.author}</p>

                <div className="flex justify-between mt-3">
                  <span>{course.price}</span>
                  <span>{course.duration}</span>
                </div>
              </div>
            ))
          )}

        </div>

      </div>
    </div>
  );
}