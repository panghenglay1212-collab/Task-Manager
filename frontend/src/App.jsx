import { useState } from "react";
import Login from "./Login";
import Tasks from "./Tasks";

function App() {
  const [loggedIn, setLoggedIn] = useState(localStorage.getItem("token"));

  function handleLogout() {
    localStorage.removeItem("token");
    setLoggedIn(false);
  }

  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  return <Tasks onLogout={handleLogout} />;
}

export default App;
