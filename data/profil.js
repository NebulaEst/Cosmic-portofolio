// Sebagian besar isi website ada di file ini.
// Teks yang diawali "UBAH:" tampil sebagai tanda kuning di website.
// Ganti dengan isi asli (tanpa kata "UBAH:"), maka tandanya hilang.
export const profil = {
  nama: "Rafly Al Razaq",
  lokasi: "Bukittinggi, Sumatera Barat",
  ringkasan:
    "Mahasiswa Sistem Informasi semester 5 di Politeknik Negeri Padang. Saya mencari posisi magang sebagai Web Developer.",
  tentang: [
    "Saya berminat pada pengembangan web, mencakup frontend, backend, dan full stack. Saya berpengalaman membangun proyek dengan HTML, JavaScript, Laravel, dan Flutter, serta mengintegrasikan REST API.",
    "Saya terbiasa berkoordinasi dalam tim melalui kepanitiaan kegiatan kampus. Saya ingin menerapkan keterampilan pada proyek nyata dan berkembang bersama tim profesional.",
  ],
  email: "raflyalrazaq@gmail.com",
  telepon: "083182518653",
  whatsapp: "https://wa.me/6283182518653",
  github: "https://github.com/NebulaEst",
  catatanEmail: "UBAH: pastikan email aktif. CV memakai alamat di atas, README GitHub memakai raflyalrazaq3@gmail.com",
  instagram: "https://instagram.com/raflyalrazaq_",
  linkedin: "https://www.linkedin.com/in/rafly-alrazaq-518905369",
};

export const peran = ["Web Developer", "Front-End Designer", "Project Explorer", "Microservice | Security | Mobile Learner"];

export const info = [
  { grup: "Sedang dipelajari", isi: "Microservices, sistem keamanan, dan mobile programming" },
  { grup: "Hobi", isi: "Futsal, basket, voli, dan gaming" },
  { grup: "Fun fact", isi: "Penasaran dengan bagaimana dunia kerja berjalan" },
];

export const teknologi = [
  { grup: "Bahasa pemrograman", isi: ["PHP", "Python", "JavaScript", "Dart"] },
  { grup: "Framework dan alat", isi: ["Laravel", "React", "Flutter", "Git", "GitHub", "Figma", "Docker", "VS Code", "Insomnia"] },
];

// Untuk tiap proyek: isi "peran" dan "demo" (alamat https://...).
const kosong = {
  peran: "UBAH: peran Anda dan fitur utama",
  demo: "UBAH: tautan demo, atau kosongkan dengan \"\"",
  gambar: "", // isi mis. "/proyek/nama.png" (simpan file di folder public/proyek)
};

export const proyek = [
  { nama: "Micro-Service", teknologi: "Laravel", deskripsi: "Penerapan arsitektur microservice untuk memisahkan layanan backend, dibangun dengan Laravel (Blade).", ...kosong },
  { nama: "omdb_rafly2B", teknologi: "JavaScript", deskripsi: "Aplikasi web yang mengambil dan menampilkan data film dari OMDb API.", ...kosong },
  { nama: "Flutter-Exercise", teknologi: "Flutter", deskripsi: "Latihan membuat aplikasi mobile menggunakan Flutter (Dart).", ...kosong },
  { nama: "PBL", teknologi: "UBAH: teknologi", deskripsi: "UBAH: deskripsi singkat proyek PBL", ...kosong },
  { nama: "UAS-RAFLY-AL-RAZAQ", teknologi: "HTML", deskripsi: "Proyek Ujian Akhir Semester berbasis web dengan HTML.", ...kosong },
  { nama: "suki-project", teknologi: "JavaScript", deskripsi: "UBAH: jelaskan fungsi aplikasi web suki-project", ...kosong },
].map((p) => ({ ...p, tautan: `${profil.github}/${p.nama}` }));

export const keahlian = [
  { grup: "Frontend", isi: "HTML dan JavaScript" },
  { grup: "Backend", isi: "Laravel (Blade) dan arsitektur microservice" },
  { grup: "Mobile", isi: "Flutter (Dart)" },
  { grup: "Integrasi dan alat", isi: "Konsumsi REST API, Git, dan GitHub" },
  { grup: "Cloud", isi: "Dasar cloud computing (AWS)" },
  { grup: "Soft skill", isi: "Kerja sama tim dan koordinasi, manajemen waktu, problem solving, komunikasi, cepat beradaptasi" },
  { grup: "Bahasa", isi: "Bahasa Indonesia, aktif lisan dan tulisan" },
];

export const pendidikan = {
  kampus: "Politeknik Negeri Padang",
  jurusan: "Teknologi Informasi, program studi Sistem Informasi",
  periode: "2024 – 2027 (perkiraan lulus)",
};

export const sertifikat = [
  { nama: "HCIA-Datacom V1.0 Course", penerbit: "Huawei ICT Academy, Certificate of Completion", waktu: "Oktober 2026", isi: "Dasar jaringan data, routing dan switching, serta konfigurasi perangkat jaringan." },
  { nama: "Cloud Foundations", penerbit: "AWS Academy, Training Badge (20 jam)", waktu: "Mei 2026", isi: "Konsep dasar cloud computing, layanan inti AWS, keamanan, dan model harga." },
];

export const organisasi = [
  { nama: "Panitia PKTOS Semester 2", waktu: "28 April – 2 Mei 2025", isi: "Kembali bertugas dalam koordinasi lapangan dan pengelolaan perlengkapan acara." },
  { nama: "Panitia PKTOS Semester 1", waktu: "30 September – 5 Oktober 2024", isi: "Mengoordinasikan kegiatan di lapangan bersama tim panitia serta mengelola kebutuhan dan penyediaan perlengkapan acara." },
];
