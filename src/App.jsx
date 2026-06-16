import { Routes, Route } from "react-router-dom";

import Dashboard from "./Dashboard";
import Profile from "./Profile";
import Courses from "./Courses";
import Settings from "./Setting";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}

export default App;