import React, { useState } from "react";
import {
  Home,
  BookOpen,
  User,
  Settings,
  ArrowLeft,
  CheckCircle2,
  Mail,
  MapPin,
  Globe,
  Star,
  Briefcase
} from "lucide-react";

export default function Profile({ courses = [], goToDashboard, goToCourses, goToMyLearning }) {

  const [editMode, setEditMode] = useState(false);

  const [profile, setProfile] = useState({
    name: "Dinesh Kumar",
    title: "Senior Instructor",
    email: "dinesh@edutrack.com",
    location: "Madurai, Tamil Nadu",
    website: "dinesh.dev",
    bio: "Full stack developer & educator with React and Node expertise."
  });

  const instructorCourses = courses.filter(
    c => c.author === "Dinesh" || c.author?.includes("You")
  );

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  return (
    <div className="flex h-screen bg-slate-100 font-sans">

      {/* ================= LEFT SIDEBAR (DASHBOARD STYLE) ================= */}
      <aside className="w-56 bg-white flex flex-col py-6 px-3 shadow-sm shrink-0">

        {/* LOGO */}
        <div className="flex items-center gap-2 mb-10 px-3">
          <span className="text-2xl">🎓</span>
          <span className="text-xl font-bold text-slate-800">
            EduTrack
          </span>
        </div>

        {/* MENU */}
        <nav className="flex flex-col gap-1 flex-1">

          <button
            onClick={goToDashboard}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50"
          >
            <Home className="w-4 h-4" /> Home
          </button>

          <button
            onClick={goToCourses}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50"
          >
            <BookOpen className="w-4 h-4" /> Courses
          </button>

          <button
            onClick={goToMyLearning}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50"
          >
            📖 My Learning
          </button>

          <button
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold bg-blue-50 text-blue-600"
          >
            <User className="w-4 h-4" /> Profile
          </button>

          <button
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50"
          >
            <Settings className="w-4 h-4" /> Settings
          </button>

        </nav>

        {/* USER */}
        <div className="border-t pt-4 px-3">
          <p className="text-sm font-bold">Dinesh</p>
          <p className="text-xs text-slate-400">Student</p>
        </div>

      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <div className="flex-1 overflow-y-auto p-6">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">

          <button
            onClick={goToDashboard}
            className="flex items-center gap-2 text-slate-600"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          <button
            onClick={() => setEditMode(!editMode)}
            className="bg-black text-white px-4 py-2 rounded-xl text-sm"
          >
            {editMode ? "Save Profile" : "Edit Profile"}
          </button>

        </div>

        {/* PROFILE CARD */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* LEFT CARD */}
          <div className="bg-white p-6 rounded-2xl shadow text-center">

            <div className="w-24 h-24 mx-auto bg-slate-900 text-white flex items-center justify-center rounded-2xl text-3xl font-bold">
              D
            </div>

            {editMode ? (
              <input
                name="name"
                value={profile.name}
                onChange={handleChange}
                className="mt-3 border p-2 rounded w-full text-center"
              />
            ) : (
              <h2 className="mt-3 font-bold flex justify-center items-center gap-1">
                {profile.name}
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
              </h2>
            )}

            <p className="text-sm text-blue-600">{profile.title}</p>

            <div className="mt-4 text-xs text-slate-500 space-y-2">

              <div className="flex items-center gap-2">
                <Mail className="w-3 h-3" />
                {editMode ? (
                  <input
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    className="border p-1 rounded w-full"
                  />
                ) : (
                  profile.email
                )}
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="w-3 h-3" />
                {profile.location}
              </div>

              <div className="flex items-center gap-2 text-blue-600">
                <Globe className="w-3 h-3" />
                {profile.website}
              </div>

            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="lg:col-span-2 space-y-6">

            {/* BIO */}
            <div className="bg-white p-6 rounded-2xl shadow">

              <h2 className="font-bold flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-blue-600" />
                About Me
              </h2>

              {editMode ? (
                <textarea
                  name="bio"
                  value={profile.bio}
                  onChange={handleChange}
                  className="w-full border p-2 rounded mt-3"
                  rows={4}
                />
              ) : (
                <p className="text-sm text-slate-600 mt-3">
                  {profile.bio}
                </p>
              )}

            </div>

            {/* STATS */}
            <div className="grid grid-cols-3 gap-4">

              <div className="bg-white p-4 rounded-xl shadow">
                Courses: {instructorCourses.length}
              </div>

              <div className="bg-white p-4 rounded-xl shadow">
                Students: 14.2K
              </div>

              <div className="bg-white p-4 rounded-xl shadow flex items-center gap-1">
                4.9 <Star className="w-4 h-4 text-yellow-500" />
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}