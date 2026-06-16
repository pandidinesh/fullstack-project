import React, { useState } from "react";

export default function Login({ goToSignup, onLoginSuccess }) {
  const [role, setRole] = useState("student");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);

    if (selectedRole === "teacher") {
      setEmail("teacher@edutrack.com");
      setPassword("teacher123");
    } else {
      setEmail("");
      setPassword("");
    }

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!email || !password) {
      setError("Email and Password required ❌");
      return;
    }

    // Teacher Fixed Login
    if (role === "teacher") {
      if (
        email === "teacher@edutrack.com" &&
        password === "teacher123"
      ) {
        setSuccess("Teacher Login Successful ✅");

        setTimeout(() => {
          onLoginSuccess();
        }, 700);

        return;
      }

      setError("Invalid Teacher Credentials ❌");
      return;
    }

    // Student Login
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed ❌");
        return;
      }

      setSuccess("Login Successful ✅");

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

      <div className="flex-1 flex items-center justify-center px-4">

        <div className="w-full max-w-[420px] bg-white rounded-2xl border border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.05)] p-8">

          {/* STUDENT / TEACHER */}
          <div className="flex mb-5 bg-gray-100 p-1 rounded-lg">

            <button
              onClick={() => handleRoleChange("student")}
              className={`flex-1 py-2 rounded-lg font-semibold ${
                role === "student"
                  ? "bg-blue-600 text-white"
                  : "text-gray-600"
              }`}
            >
              Student
            </button>

            <button
              onClick={() => handleRoleChange("teacher")}
              className={`flex-1 py-2 rounded-lg font-semibold ${
                role === "teacher"
                  ? "bg-purple-600 text-white"
                  : "text-gray-600"
              }`}
            >
              Teacher
            </button>

          </div>

          <h2 className="text-2xl font-semibold text-gray-900 text-center">
            Welcome Back
          </h2>

          <p className="text-sm text-gray-500 text-center mb-6">
            {role === "teacher"
              ? "Teacher Login"
              : "Student Login"}
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="text-xs font-bold uppercase text-gray-500">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1 px-4 py-3 bg-[#f8fafc] border border-gray-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-gray-500">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-1 px-4 py-3 bg-[#f8fafc] border border-gray-300 rounded-lg text-sm"
              />
            </div>

            {error && (
              <p className="text-red-600 text-sm font-semibold">
                {error}
              </p>
            )}

            {success && (
              <p className="text-green-600 text-sm font-semibold">
                {success}
              </p>
            )}

            <button
              type="submit"
              className={`w-full py-3 text-white font-semibold rounded-lg ${
                role === "teacher"
                  ? "bg-purple-600"
                  : "bg-[#0061a6]"
              }`}
            >
              Sign In
            </button>

          </form>

          {/* STUDENT ONLY SIGNUP */}
          {role === "student" && (
            <>
              <hr className="my-5 border-gray-200" />

              <p className="text-center text-sm text-gray-600">
                Don't have an account?{" "}
                <button
                  onClick={goToSignup}
                  className="text-blue-600 font-semibold hover:underline"
                >
                  Sign Up
                </button>
              </p>
            </>
          )}

        </div>
      </div>

      <footer className="text-center text-xs text-gray-500 py-4">
        © 2026 EduTrack
      </footer>

    </div>
  );
}