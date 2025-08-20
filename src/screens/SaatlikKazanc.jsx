import React from "react";
import CardGrid from "../components/CardGrid";
import BannerAd from "../components/BannerAd";

export default function SaatlikKazanc() {
  return (
    <div className="p-4 text-center">
      <h1 className="text-2xl font-bold mb-4">⏳ Saatlik Kazanç</h1>
      <CardGrid />
      <div className="mt-6">
        <BannerAd />
      </div>
    </div>
  );
}