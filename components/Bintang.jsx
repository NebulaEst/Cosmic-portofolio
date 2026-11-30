// Posisi dihitung dengan rumus tetap agar hasil server dan browser selalu sama.
const bintang = Array.from({ length: 80 }, (_, i) => ({
  left: `${(i * 61.8) % 100}%`,
  top: `${(i * 37.3 + (i % 7) * 5) % 100}%`,
  width: 1 + (i % 3),
  height: 1 + (i % 3),
  animationDelay: `-${(i % 11) * 0.5}s`,
  animationDuration: `${3 + (i % 4)}s`,
}));

export default function Bintang() {
  return (
    <div className="bintang" aria-hidden="true">
      {bintang.map((s, i) => <i key={i} style={s} />)}
    </div>
  );
}
