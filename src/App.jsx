import { useState } from "react";
import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  return (
    <div className="container">
      <h1>AnythingAI Task Manager</h1>

      {!isLoggedIn ? (
        <div className="auth-wrapper">
          <div className="card">
            <Register />
          </div>

          <div className="card">
            <Login setIsLoggedIn={setIsLoggedIn} />
          </div>
        </div>
      ) : (
        <div className="card">
          <Dashboard setIsLoggedIn={setIsLoggedIn} />
        </div>
      )}
    </div>
  );
}

export default App;
