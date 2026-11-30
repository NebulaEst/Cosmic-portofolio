"use client";
import { useEffect, useState } from "react";

export default function Ketik({ daftar }) {
  const [teks, setTeks] = useState(daftar[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0, n = daftar[0].length, hapus = true, timer;
    const jalan = () => {
      n += hapus ? -1 : 1;
      setTeks(daftar[i].slice(0, n));
      let jeda = hapus ? 35 : 75;
      if (!hapus && n === daftar[i].length) { hapus = true; jeda = 1800; }
      else if (hapus && n === 0) { hapus = false; i = (i + 1) % daftar.length; jeda = 300; }
      timer = setTimeout(jalan, jeda);
    };
    timer = setTimeout(jalan, 1800);
    return () => clearTimeout(timer);
  }, [daftar]);

  return (
    <p className="ketik" aria-label={daftar.join(", ")}>
      <span aria-hidden="true"><span>{teks}</span></span>
    </p>
  );
}
