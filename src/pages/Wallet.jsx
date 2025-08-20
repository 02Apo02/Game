import React, { useContext } from "react";
import { GameContext } from "../context/GameContext";

export default function Wallet() {
  const { coins } = useContext(GameContext);

  return (
    <div>
      <h2>💰 Cüzdan</h2>
      <p>Toplam coin: {coins}</p>
    </div>
  );
}