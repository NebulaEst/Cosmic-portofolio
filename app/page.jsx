import Proyek from "@/components/Proyek";
import Teks from "@/components/Teks";
import Ketik from "@/components/Ketik";
import Bintang from "@/components/Bintang";
import { profil, keahlian, pendidikan, sertifikat, organisasi, peran, info, teknologi } from "@/data/profil";

function Bagian({ id, judul, children }) {
  return (
    <section id={id} className="bagian wadah">
      <h2>{judul}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function Beranda() {
  return (
    <>
      <header className="hero">
        <nav className="wadah" aria-label="Navigasi utama">
          <a href="#tentang">Tentang</a>
          <a href="#proyek">Proyek</a>
          <a href="#keahlian">Keahlian</a>
          <a href="#pengalaman">Pengalaman</a>
          <a href="#kontak">Kontak</a>
        </nav>
        <Bintang />
        <div className="wadah hero-isi">
          <div className="orbit" aria-hidden="true"><i /><i /></div>
          <h1>Rafly Al Razaq</h1>
          <p className="alias">✦ NebulaEst ✦</p>
          <Ketik daftar={peran} />
          <p className="ringkas">{profil.ringkasan}</p>
          <div className="aksi">
            <a className="tombol utama" href="#proyek">Lihat proyek</a>
            <a className="tombol" href="#kontak">Hubungi saya</a>
          </div>
          <p className="unduh"><Teks>UBAH: tambahkan tombol unduh CV</Teks></p>
          <p className="lokasi">{profil.lokasi}</p>
        </div>
      </header>

      <main>
        <Bagian id="tentang" judul="Tentang saya">
          {profil.tentang.map((t) => <p key={t}>{t}</p>)}
          <dl className="keahlian info">
            {info.map((k) => (
              <div key={k.grup}><dt>{k.grup}</dt><dd>{k.isi}</dd></div>
            ))}
          </dl>
        </Bagian>

        <Bagian id="proyek" judul="Proyek">
          <Proyek />
        </Bagian>

        <Bagian id="keahlian" judul="Keahlian">
          {teknologi.map((t) => (
            <div key={t.grup} className="rasi">
              <h3>{t.grup}</h3>
              <ul>{t.isi.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
          <dl className="keahlian">
            {keahlian.map((k) => (
              <div key={k.grup}><dt>{k.grup}</dt><dd>{k.isi}</dd></div>
            ))}
          </dl>
        </Bagian>

        <Bagian id="pengalaman" judul="Pendidikan dan pengalaman">
          <h3 className="sub">Pendidikan</h3>
          <article>
            <h4>{pendidikan.kampus}</h4>
            <p className="meta">{pendidikan.periode}</p>
            <p>{pendidikan.jurusan}</p>
          </article>
          <h3 className="sub">Sertifikat pelatihan</h3>
          {sertifikat.map((s) => (
            <article key={s.nama}>
              <h4>{s.nama}</h4>
              <p className="meta">{s.penerbit}<br />{s.waktu}</p>
              <p>{s.isi}</p>
            </article>
          ))}
          <h3 className="sub">Organisasi</h3>
          <p>Koordinator Lapangan dan Perlengkapan pada Pekan Kreativitas, Teknologi, Olahraga, dan Seni (PKTOS), Politeknik Negeri Padang.</p>
          {organisasi.map((o) => (
            <article key={o.nama}>
              <h4>{o.nama}</h4>
              <p className="meta">{o.waktu}</p>
              <p>{o.isi}</p>
            </article>
          ))}
        </Bagian>
        <Bagian id="motto" judul="Motto hidup">
          <div className="motto" tabIndex={0} role="region" aria-label="Kutipan anime, geser untuk membaca">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/quotes.svg" alt="Kumpulan kutipan anime yang menjadi motto hidup Rafly" width={900} height={170} />
          </div>
        </Bagian>
      </main>

      <footer id="kontak" className="kontak">
        <div className="wadah">
          <h2>Mari terhubung</h2>
          <p>Saya terbuka untuk kesempatan magang sebagai Web Developer.</p>
          {profil.catatanEmail && <p className="catatan"><Teks>{profil.catatanEmail}</Teks></p>}
          <ul>
            <li><span>Email</span><a href={`mailto:${profil.email}`}>{profil.email}</a></li>
            <li><span>WhatsApp</span><a href={profil.whatsapp} target="_blank" rel="noopener noreferrer">{profil.telepon}</a></li>
            <li><span>GitHub</span><a href={profil.github} target="_blank" rel="noopener noreferrer">github.com/NebulaEst</a></li>
            <li><span>LinkedIn</span><a href={profil.linkedin} target="_blank" rel="noopener noreferrer">Rafly Al Razaq</a></li>
            <li><span>Instagram</span><a href={profil.instagram} target="_blank" rel="noopener noreferrer">@raflyalrazaq_</a></li>
          </ul>
          <p className="kecil">{profil.nama}, {profil.lokasi}</p>
        </div>
      </footer>
    </>
  );
}
