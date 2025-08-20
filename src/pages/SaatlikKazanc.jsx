import React, { useContext } from "react";
import { GameContext } from "../context/GameContext";
import Card from "../components/Card";

export default function SaatlikKazanc() {
  const { cards, upgradeCard } = useContext(GameContext);

  return (
    <div>
      <h2>⏳ Saatlik Kazanç</h2>
      {cards.map((c, i) => (
        <Card
          key={i}
          name={c.name}
          level={c.level}
          income={c.income}
          upgrade={() => upgradeCard(i)}
        />
      ))}
      <div style={{ marginTop: "20px" }}>
        {/* Adsterra Banner */}
        <script async="async" data-cfasync="false" src="//pl27440788.profitableratecpm.com/93568139725ab26c6aeaf11fb9d43a1e/invoke.js"></script>
        <div id="container-93568139725ab26c6aeaf11fb9d43a1e"></div>
      </div>
    </div>
  );
}