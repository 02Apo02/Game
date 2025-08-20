import React, { useEffect } from "react";

export default function BannerAd() {
  useEffect(() => {
    const script = document.createElement("script");
    script.async = true;
    script.dataset.cfasync = "false";
    script.src =
      "//pl27440788.profitableratecpm.com/93568139725ab26c6aeaf11fb9d43a1e/invoke.js";
    document.body.appendChild(script);
  }, []);

  return <div id="container-93568139725ab26c6aeaf11fb9d43a1e"></div>;
}