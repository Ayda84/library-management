import { useState, useEffect } from "react";

function getPersianDate(): string {
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export default function TodayDate() {
  const [date, setDate] = useState<string>(getPersianDate());

  useEffect(() => {
    const timer = setInterval(() => {
      setDate(getPersianDate());
    }, 60_000);

    return () => clearInterval(timer);
  }, []);

  return <span className="text-sm">{date}</span>;
}
