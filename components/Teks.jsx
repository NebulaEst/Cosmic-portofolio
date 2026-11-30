// Teks yang diawali "UBAH:" ditampilkan sebagai tanda kuning.
export const belumDiisi = (t) => typeof t === "string" && t.startsWith("UBAH:");

export default function Teks({ children }) {
  return belumDiisi(children) ? <span className="ubah">✎ {children}</span> : children;
}
