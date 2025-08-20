import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import SaatlikKazanc from "./pages/SaatlikKazanc";
import Gorev from "./pages/Gorev";
import Wallet from "./pages/Wallet";
import Admin from "./pages/Admin";
import "./styles/App.css";

export default function App() {
  const [screen, setScreen] = useState("home");

  const renderScreen = () => {
    switch (screen) {
      case "home": return <Home />;
      case "kazanc": return <SaatlikKazanc />;
      case "gorev": return <Gorev />;
      case "wallet": return <Wallet />;
      case "admin": return <Admin />;
      default: return <Home />;
    }
  };

  return (
    <div className="app-container">
      {renderScreen()}
      <Navbar setScreen={setScreen} />
    </div>
  );
}