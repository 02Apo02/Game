import React, { useEffect, useState } from "react";

export default function Timer({ cooldown }) {
  const [time, setTime] = useState(cooldown);

  useEffect(() => {
    if (time > 0) {
      const interval = setInterval(() => setTime(time - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [time]);

  return <span>{time > 0 ? `${time}s` : "Hazır!"}</span>;
}