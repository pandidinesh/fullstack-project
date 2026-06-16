import React, { useState } from "react";

export default function Settings({ goToDashboard }) {

  const [emailNotif, setEmailNotif] = useState(true);
  const [marketplace, setMarketplace] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);

  return (
    <div className="min-h-screen bg-slate-100 p-6 flex justify-center">

      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-md p-6">

        {/* HEADER */}
        <div className="border-b pb-4 mb-6">
          <h1 className="text-2xl font-bold text-slate-800">
            ⚙️ Account Settings
          </h1>
          <p className="text-sm text-slate-500">
            Manage your learning preferences and account configuration
          </p>
        </div>

        {/* SETTINGS LIST */}
        <div className="space-y-5">

          {/* EMAIL NOTIFICATIONS */}
          <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl">
            <div>
              <h2 className="font-semibold text-slate-800">Email Notifications</h2>
              <p className="text-xs text-slate-500">
                Get updates about courses, certificates & progress
              </p>
            </div>

            <input
              type="checkbox"
              checked={emailNotif}
              onChange={() => setEmailNotif(!emailNotif)}
              className="w-5 h-5 accent-blue-600"
            />
          </div>
          

          {/* MARKETPLACE VISIBILITY */}
          <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl">
            <div>
              <h2 className="font-semibold text-slate-800">
                Marketplace Visibility
              </h2>
              <p className="text-xs text-slate-500">
                Show your profile publicly for course selling
              </p>
            </div>

            <input
              type="checkbox"
              checked={marketplace}
              onChange={() => setMarketplace(!marketplace)}
              className="w-5 h-5 accent-blue-600"
            />
          </div>

          {/* DARK MODE */}
          <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl">
            <div>
              <h2 className="font-semibold text-slate-800">Dark Mode</h2>
              <p className="text-xs text-slate-500">
                Switch UI theme for better viewing experience
              </p>
            </div>

            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
              className="w-5 h-5 accent-blue-600"
            />
          </div>

          {/* AUTO PLAY */}
          <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl">
            <div>
              <h2 className="font-semibold text-slate-800">Auto Play Videos</h2>
              <p className="text-xs text-slate-500">
                Automatically play next lesson in sequence
              </p>
            </div>

            <input
              type="checkbox"
              checked={autoPlay}
              onChange={() => setAutoPlay(!autoPlay)}
              className="w-5 h-5 accent-blue-600"
            />
          </div>

        </div>

        {/* FOOTER BUTTONS */}
        <div className="flex justify-end gap-3 mt-8 pt-4 border-t">

          <button
            onClick={goToDashboard}
            className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300"
          >
            Cancel
          </button>

          <button
            onClick={() => alert("Settings Saved Successfully ✅")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Save Changes
          </button>

        </div>

      </div>

    </div>
  );
}