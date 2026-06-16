import React, { useState } from "react";

import Login from "./Login";
import Signup from "./Signup";
import Dashboard from "./Dashboard";
import Courses from "./Courses";
import Course2 from "./Course2";
import Course3 from "./Course3";
import CreateCourseForm from "./CreateCourseForm";
import Settings from "./Settings";

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);

  const [courses, setCourses] = useState([
    {
      title: "Full Stack Web Development",
      author: "Dr. Sarah",
      price: "$99",
      time: "24h 30m",
      category: "TECH",
      color: "bg-blue-500",
    },
  ]);

  const navigate = (pageName) => {
    setPage(pageName);
  };

  const addCourse = (course) => {
    setCourses((prev) => [...prev, course]);
    navigate("courses");
  };

  const handleLoginSuccess = (userData, userRole) => {
    setUser(userData);
    setRole(userRole);
    navigate("dashboard");
  };

  return (
    <>
      {/* LOGIN */}
      {page === "login" && (
        <Login
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {/* SIGNUP */}
      {page === "signup" && (
        <Signup
          goToLogin={() => navigate("login")}
        />
      )}

      {/* DASHBOARD */}
      {page === "dashboard" && (
      <Dashboard
  role={role}
  goToCourses={() => navigate("courses")}
  goToMyLearning={() => navigate("mylearning")}
  goToProfile={() => navigate("profile")}
  goToSetting={() => navigate("settings")}
/>
      )}

      {/* COURSES */}
      {page === "courses" && (
        <Courses
          role={role}
          courses={courses}
          goToCreateCourse={() => navigate("create")}
          goToDashboard={() => navigate("dashboard")}
          goToCourses={() => navigate("courses")}
          goToMyLearning={() => navigate("mylearning")}
          goToProfile={() => navigate("profile")}
          goToSetting={() => navigate("settings")}
        />
      )}

  {/* CREATE COURSE */}
  {page === "create" && (
    <CreateCourseForm
      onSaveCourse={addCourse}
      goBack={() => navigate("courses")}
    />
  )}

  {/* MY LEARNING */}
  {page === "mylearning" && (
    <Course2
      goToDashboard={() => navigate("dashboard")}
      goToCourses={() => navigate("courses")}
      goToMyLearning={() => navigate("mylearning")}
      goToProfile={() => navigate("profile")}
      goToSetting={() => navigate("settings")}
    />
  )}

  {/* PROFILE */}
  {page === "profile" && (
   <Course3
  courses={courses}
  goToDashboard={() => navigate("dashboard")}
  goToCourses={() => navigate("courses")}
  goToMyLearning={() => navigate("mylearning")}
/>
  )}

  {/* SETTINGS */}
  {page === "settings" && (
    <Settings
      goToDashboard={() => navigate("dashboard")}
      goBack={() => navigate("dashboard")}
    />
  )}
</>

);
}

export default App;
