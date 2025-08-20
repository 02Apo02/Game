import React from "react";
import "./../styles/Card.css";

export default function Card({ name, level, income, upgrade }) {
  return (
    <div className="card">
      <h3>{name} (Lv {level})</h3>
      <p>Kazanç: {income.toLocaleString()} coin/saat</p>
      <button onClick={upgrade}>Yükselt</button>
    </div>
  );
}