import React, { useState } from "react";
import Login from "./Login";
import Signup from "./Signup";

function App() {
  const [page, setPage] = useState("login");

  return (
    <>
      {page === "login" ? (
        <Login goToSignup={() => setPage("signup")} />
      ) : (
        <Signup goToLogin={() => setPage("login")} />
      )}
    </>
  );
}

export default App;