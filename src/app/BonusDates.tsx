"use client";

import { useEffect, useState } from "react";

const MONTHS = [
  "Januar",
  "Februar",
  "März",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Dezember",
];

/** Data de hoje no fuso da Alemanha (Europe/Berlin), independente do fuso do visitante. */
function berlinToday(): Date {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return new Date(Date.UTC(get("year"), get("month") - 1, get("day")));
}

/** Hoje, amanhã e depois de amanhã (horário de Berlim), ex.: "14., 15. oder 16. Dezember". */
function formatDates(): string {
  const start = berlinToday();
  const days = [0, 1, 2].map((offset) => {
    const d = new Date(start);
    d.setUTCDate(d.getUTCDate() + offset);
    return { day: d.getUTCDate(), month: d.getUTCMonth() };
  });

  const [a, b, c] = days;
  if (a.month === c.month) return `${a.day}., ${b.day}. oder ${c.day}. ${MONTHS[c.month]}`;
  if (a.month === b.month) return `${a.day}., ${b.day}. ${MONTHS[b.month]} oder ${c.day}. ${MONTHS[c.month]}`;
  return `${a.day}. ${MONTHS[a.month]}, ${b.day}. oder ${c.day}. ${MONTHS[c.month]}`;
}

export default function BonusDates() {
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setText(formatDates());
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

  // Antes da hidratação mostra um espaço reservado invisível para não piscar uma data errada.
  return <span className={text ? undefined : "invisible"}>{text ?? "14., 15. oder 16. Dezember"}</span>;
}
