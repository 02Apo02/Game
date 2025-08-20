import React from "react";
import "./../styles/Navbar.css";

export default function Navbar({ setScreen }) {
  return (
    <div className="navbar">
      <button onClick={() => setScreen("home")}>🏠 Ana</button>
      <button onClick={() => setScreen("kazanc")}>⏳ Saatlik</button>
      <button onClick={() => setScreen("gorev")}>📋 Görev</button>
      <button onClick={() => setScreen("wallet")}>💰 Cüzdan</button>
      <button onClick={() => setScreen("admin")}>⚙️ Admin</button>
    </div>
  );
}