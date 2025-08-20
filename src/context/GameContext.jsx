import React, { createContext, useState } from "react";

export const GameContext = createContext();

export function GameProvider({ children }) {
  const [coins, setCoins] = useState(0);
  const [users] = useState([{ id: 1, name: "Oyuncu1" }]);

  const [cards, setCards] = useState([
    { name: "Restoran 1", level: 1, income: 100 },
    { name: "Restoran 2", level: 1, income: 200 },
    { name: "İşletme 1", level: 1, income: 300 }
  ]);

  const addCoin = () => setCoins(coins + 1);

  const upgradeCard = (index) => {
    setCards((prev) => {
      const updated = [...prev];
      updated[index].level++;
      updated[index].income = updated[index].income * 1.2;
      return updated;
    });
  };

  return (
    <GameContext.Provider value={{ coins, addCoin, cards, upgradeCard, users }}>
      {children}
    </GameContext.Provider>
  );
}