"use client";
import { useEffect, useState } from "react";

export function LiveClock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString("de-DE"));
    f(); const id = setInterval(f, 1000); return () => clearInterval(id);
  }, []);
  return <span className="clock">{t}</span>;
}

export function BlubbCounter() {
  const [n, setN] = useState(0);
  const [pops, setPops] = useState([]);
  useEffect(() => {
    try { setN(Number(localStorage.getItem("blubbs") || 0)); } catch {}
  }, []);
  const blub = () => {
    const v = n + 1; setN(v);
    try { localStorage.setItem("blubbs", String(v)); } catch {}
    const id = Math.random();
    setPops((p) => [...p, id]);
    setTimeout(() => setPops((p) => p.filter((x) => x !== id)), 900);
  };
  return (
    <button className="stat blub" onClick={blub}>
      <b>{n}</b><small>Blubbs von dir · tippen!</small>
      {pops.map((id) => <span key={id} className="pop">blub</span>)}
    </button>
  );
}

export function FishOMeter() {
  const [v, setV] = useState(0);
  useEffect(() => {
    let x = 0; const id = setInterval(() => { x += 2; setV(Math.min(100, x)); if (x >= 100) clearInterval(id); }, 25);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="stat meter">
      <b>{v}%</b><small>Fisch-o-Meter</small>
      <div className="bar"><div style={{ width: v + "%" }} /></div>
    </div>
  );
}

export function TickerFeed({ items }) {
  const [extra, setExtra] = useState([]);
  useEffect(() => {
    const lines = [
      "Neue Blasen gesichtet. Analyse läuft.",
      "Aquarium-Temperatur stabil. Fisch zufrieden.",
      "Er hat gerade wieder eine Runde geschwommen.",
      "Server-LED blinkt grün. Fisch blinkt zurück.",
      "Zeuge berichtet: „blub“. Mehr wurde nicht gesagt.",
      "Ein weiterer RAM-Riegel wird vermisst.",
    ];
    let i = 0;
    const id = setInterval(() => {
      const time = new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
      setExtra((e) => [[time, "neu", lines[i++ % lines.length]], ...e].slice(0, 6));
    }, 9000);
    return () => clearInterval(id);
  }, []);
  const all = [...extra, ...[...items].reverse()];
  return (
    <ol className="feed">
      {all.map(([time, kind, text], i) => (
        <li key={i + text + time} className={kind}>
          <time>{time}</time>
          <div>
            {kind === "eil" && <span className="badge red">EIL</span>}
            {kind === "video" && <span className="badge">VIDEO</span>}
            {kind === "musik" && <span className="badge">MUSIK</span>}
            {kind === "neu" && <span className="badge green">LIVE</span>}
            {text}
          </div>
        </li>
      ))}
    </ol>
  );
}
