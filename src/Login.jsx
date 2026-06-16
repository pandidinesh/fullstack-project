import React, { useState } from "react";

export default function Login({ goToSignup, onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // EMPTY CHECK (same UI logic)
    if (!email || !password) {
      setError("Email and Password required ❌");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed ❌");
        return;
      }

      setSuccess("Login Successful ✅");

      console.log("User Data:", data.user);

      setTimeout(() => {
        onLoginSuccess();
      }, 700);

    } catch (err) {
      console.log(err);
      setError("Server not reachable ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#e0f0ff] to-[#f4f9ff] flex flex-col justify-between font-sans">

      {/* CENTER */}
      <div className="flex-1 flex items-center justify-center px-4">

        <div className="w-full max-w-[420px] bg-white rounded-2xl border border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.05)] p-8">

          {/* TITLE */}
          <h2 className="text-2xl font-semibold text-gray-900 text-center">
            Welcome Back
          </h2>

          <p className="text-sm text-gray-500 text-center mb-6">
            Log in to access your courses
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* EMAIL */}
            <div>
              <label className="text-xs font-bold uppercase text-gray-500">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@university.edu"
                className="w-full mt-1 px-4 py-3 bg-[#f8fafc] border border-gray-300 rounded-lg text-sm focus:border-blue-500 outline-none"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-xs font-bold uppercase text-gray-500">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full mt-1 px-4 py-3 bg-[#f8fafc] border border-gray-300 rounded-lg text-sm focus:border-blue-500 outline-none"
              />
            </div>

            {/* ERROR */}
            {error && (
              <p className="text-red-600 text-sm font-semibold">
                {error}
              </p>
            )}

            {/* SUCCESS */}
            {success && (
              <p className="text-green-600 text-sm font-semibold">
                {success}
              </p>
            )}

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full py-3 bg-[#0061a6] hover:bg-[#00528c] text-white font-semibold rounded-lg transition"
            >
              Sign In
            </button>

          </form>

          <hr className="my-5 border-gray-200" />

          {/* SIGNUP */}
          <p className="text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <button
              onClick={goToSignup}
              className="text-blue-600 font-semibold hover:underline"
            >
              Sign Up
            </button>
          </p>

        </div>
      </div>

      {/* FOOTER */}
      <footer className="text-center text-xs text-gray-500 py-4">
        © 2026 EduTrack
      </footer>

    </div>
  );
}