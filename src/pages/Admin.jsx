import React, { useContext } from "react";
import { GameContext } from "../context/GameContext";

export default function Admin() {
  const { users, cards } = useContext(GameContext);

  return (
    <div>
      <h2>⚙️ Admin Paneli</h2>
      <p>Oyuncu sayısı: {users.length}</p>
      <p>Kart sayısı: {cards.length}</p>
    </div>
  );
}