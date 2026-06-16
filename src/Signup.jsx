import React, { useState } from "react";

export default function Signup({ goToLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // ❌ EMPTY CHECK
    if (!email || !password) {
      setError("Email and Password required ❌");
      return;
    }

    // ❌ EMAIL FORMAT CHECK
    if (!email.includes("@")) {
      setError("Enter valid email ❌");
      return;
    }

    // ❌ PASSWORD RULE
    const passwordRegex =
      /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/;

    if (!passwordRegex.test(password)) {
      setError("Password must be 8+ chars with number & symbol ❌");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/signup", {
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
        setError(data.error || "Signup failed ❌");
        setLoading(false);
        return;
      }

      setSuccess("Account Created Successfully ✅");

      setTimeout(() => {
        goToLogin();
      }, 800);
    } catch (err) {
      console.log(err);
      setError("Server not reachable ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#e0f0ff] to-[#f4f9ff] flex items-center justify-center px-4">

      <div className="w-full max-w-[420px] bg-white rounded-2xl border border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.05)] p-8">

        {/* TITLE */}
        <h2 className="text-2xl font-semibold text-gray-900 text-center">
          Create Account
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Join EduTrack learning platform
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
              placeholder="Min 8 chars + number + symbol"
              className="w-full mt-1 px-4 py-3 bg-[#f8fafc] border border-gray-300 rounded-lg text-sm focus:border-blue-500 outline-none"
            />
          </div>

          {/* ERROR */}
          {error && (
            <p className="text-red-600 text-sm font-semibold">{error}</p>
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
            disabled={loading}
            className="w-full py-3 bg-[#0061a6] hover:bg-[#00528c] text-white font-semibold rounded-lg transition"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

        </form>

        <hr className="my-5 border-gray-200" />

        {/* LOGIN LINK */}
        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <button
            onClick={goToLogin}
            className="text-blue-600 font-semibold hover:underline"
          >
            Login
          </button>
        </p>

      </div>
    </div>
  );
}