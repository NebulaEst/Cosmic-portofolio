"use client";
import { useState } from "react";
import { proyek } from "@/data/profil";
import Teks, { belumDiisi } from "@/components/Teks";

const filter = ["Semua", ...new Set(proyek.map((p) => p.teknologi).filter((t) => !belumDiisi(t)))];

export default function Proyek() {
  const [aktif, setAktif] = useState("Semua");
  const tampil = proyek.filter((p) => aktif === "Semua" || p.teknologi === aktif);

  return (
    <>
      <div className="filter" role="group" aria-label="Saring proyek menurut teknologi">
        {filter.map((f) => (
          <button key={f} type="button" aria-pressed={aktif === f} onClick={() => setAktif(f)}>
            {f}
          </button>
        ))}
      </div>
      <ul className="daftar-proyek" aria-live="polite">
        {tampil.map((p) => (
          <li key={p.nama} className="kartu">
            {p.gambar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="layar" src={p.gambar} alt={`Tampilan proyek ${p.nama}`} />
            ) : (
              <div className="layar"><Teks>UBAH: tambahkan tangkapan layar</Teks></div>
            )}
            <h3>{p.nama}</h3>
            <p className="tek"><Teks>{p.teknologi}</Teks></p>
            <p><Teks>{p.deskripsi}</Teks></p>
            {p.peran && <p><Teks>{p.peran}</Teks></p>}
            {belumDiisi(p.demo) && <p><Teks>{p.demo}</Teks></p>}
            <div className="tautan">
              <a href={p.tautan} target="_blank" rel="noopener noreferrer" aria-label={`Lihat kode ${p.nama} di GitHub`}>Lihat kode</a>
              {p.demo && !belumDiisi(p.demo) && (
                <a href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`Lihat demo ${p.nama}`}>Lihat demo</a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
