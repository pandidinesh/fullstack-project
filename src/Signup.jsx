import React, { useState } from "react";

export default function Signup({ goToLogin }) {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullname || !formData.email || !formData.password) {
      alert("All fields are required");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/signup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      alert(data.message);

      if (data.success) {
        setFormData({
          fullname: "",
          email: "",
          password: "",
        });
      }
    } catch (error) {
      console.log(error);
      alert("Server Error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="bg-[#121212] p-8 rounded-3xl w-full max-w-md">
        <h1 className="text-4xl text-white font-bold text-center mb-6">
          Sign Up
        </h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullname"
            placeholder="Full Name"
            value={formData.fullname}
            onChange={handleChange}
            className="w-full p-3 mb-4 rounded-xl bg-[#222] text-white"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 mb-4 rounded-xl bg-[#222] text-white"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 mb-4 rounded-xl bg-[#222] text-white"
          />

          <button
            type="submit"
            className="w-full bg-green-500 text-black font-bold py-3 rounded-full"
          >
            Create Account
          </button>

          <p className="text-center text-gray-400 mt-5">
            Already have an account?
            <button
              type="button"
              onClick={goToLogin}
              className="text-green-500 ml-2"
            >
              Login
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}