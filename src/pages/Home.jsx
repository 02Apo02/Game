import React, { useContext } from "react";
import { GameContext } from "../context/GameContext";

export default function Home() {
  const { coins, addCoin } = useContext(GameContext);

  return (
    <div className="home-screen">
      <h1>🍕 Pizza Tapp</h1>
      <p>Toplam coin: {coins}</p>
      <button onClick={addCoin} className="pizza-btn">+1 Coin</button>
    </div>
  );
}