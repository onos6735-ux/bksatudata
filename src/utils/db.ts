import { IdentitasSekolah, Siswa, GuruBK, Kelas, LayananBK, AsesmenSiswa, SuratBK, JadwalKonseling, BukuKasus, HomeVisit } from '../types';

// Default identitas sekolah
const DEFAULT_IDENTITAS: IdentitasSekolah = {
  namaSekolah: "SMP NEGERI 4 FAKFAK",
  npsn: "60204123",
  alamat: "Jl. Yos Sudarso No. 45, Wagom, Distrik Fakfak, Kabupaten Fakfak, Papua Barat",
  telepon: "(0956) 22123",
  email: "info@smpn4fakfak.sch.id",
  kepalaSekolah: "H. Abdul Rahman S.Pd., M.Pd.",
  nipKepalaSekolah: "197204181998021004",
  tempatTandaTangan: "Fakfak",
  tanggalDokumen: formatTanggalIndonesia(),
  logoUrl: "",
  kopSuratUrl: "",
  adminPassword: "admin55"
};

const DEFAULT_SISWA: Siswa[] = [
  { id: "0098234121", nisn: "0098234121", namaSiswa: "Ahmad Rifai Uswanas", kelas: "IX-A", jk: "L", agama: "Islam", orangTua: "Husein Uswanas", alamat: "Jl. Wagom Pantai, Fakfak", noHp: "085244556789" },
  { id: "0108765432", nisn: "0108765432", namaSiswa: "Dian Safitri Gewab", kelas: "VIII-B", jk: "P", agama: "Islam", orangTua: "Musa Gewab", alamat: "Sekru, Distrik Fakfak Tengah", noHp: "082344778899" },
  { id: "0087654323", nisn: "0087654323", namaSiswa: "Yulianus Kmur", kelas: "VII-A", jk: "L", agama: "Kristen", orangTua: "Petrus Kmur", alamat: "Wagom Selatan, Fakfak", noHp: "085311223344" },
  { id: "0087654324", nisn: "0087654324", namaSiswa: "Rika Astuti", kelas: "VIII-B", jk: "P", agama: "Islam", orangTua: "Ahmad Astuti", alamat: "Kampung Baru, Fakfak", noHp: "081299887766" },
  { id: "0087654325", nisn: "0087654325", namaSiswa: "Budi Hartono", kelas: "IX-A", jk: "L", agama: "Kristen", orangTua: "Suharto Hartono", alamat: "Kokas, Fakfak", noHp: "082155667788" },
  { id: "0087654326", nisn: "0087654326", namaSiswa: "Maria Magdalena", kelas: "VII-A", jk: "P", agama: "Katolik", orangTua: "Yosep Magdalena", alamat: "Pirba, Fakfak", noHp: "085322334455" },
  { id: "0087654327", nisn: "0087654327", namaSiswa: "Muhammad Fadil", kelas: "VIII-A", jk: "L", agama: "Islam", orangTua: "Ahmad Fadil", alamat: "Wagom Utara, Fakfak", noHp: "081244332211" },
  { id: "0087654328", nisn: "0087654328", namaSiswa: "Siti Nurhaliza", kelas: "IX-A", jk: "P", agama: "Islam", orangTua: "Hasan Nurhaliza", alamat: "Sekru Timur, Fakfak", noHp: "085211223344" },
];

const DEFAULT_GURU: GuruBK[] = [
  { id: "198506122010012005", nip: "198506122010012005", nama: "Marlina Gewab, S.Psi.", jk: "P", jabatan: "Koordinator BK", noHp: "081234567890", email: "marlina.gewab@gmail.com" },
  { id: "197805152005012001", nip: "197805152005012001", nama: "Dra. Sri Wahyuni, M.Pd.", jk: "P", jabatan: "Guru BK", noHp: "081298765432", email: "sri.wahyuni@smpn4fakfak.sch.id" },
  { id: "198008202003121002", nip: "198008202003121002", nama: "Drs. Bambang Sutrisno", jk: "L", jabatan: "Guru BK", noHp: "085312345678", email: "bambang.sutrisno@smpn4fakfak.sch.id" },
];

const DEFAULT_KELAS: Kelas[] = [
  { id: "VII-A", namaKelas: "VII-A", tingkat: "VII", waliKelas: "Martha Heremba, S.Pd." },
  { id: "VII-B", namaKelas: "VII-B", tingkat: "VII", waliKelas: "Yuliana Kmur, S.Pd." },
  { id: "VIII-A", namaKelas: "VIII-A", tingkat: "VIII", waliKelas: "Hendrik Gewab, S.Pd." },
  { id: "VIII-B", namaKelas: "VIII-B", tingkat: "VIII", waliKelas: "Rina Tanggarofa, S.Pd." },
  { id: "IX-A", namaKelas: "IX-A", tingkat: "IX", waliKelas: "Wa Ode Nurhayati, S.Pd." },
  { id: "IX-B", namaKelas: "IX-B", tingkat: "IX", waliKelas: "Ahmad Yamin, S.Pd." },
];

const DEFAULT_LAYANAN: LayananBK[] = [
  { id: "L-001", tanggal: "2024-01-10", jenisLayanan: "Konseling Individual", nisn: "0098234121", namaSiswa: "Ahmad Rifai Uswanas", kelas: "IX-A", topik: "Motivasi Belajar", konselor: "Marlina Gewab, S.Psi.", uraian: "Konsultasi mengenai motivasi belajar menjelang ujian nasional. Siswa merasa kurang percaya diri.", hasil: "Siswa mendapatkan motivasi dan strategi belajar yang efektif. Jadwal belajar sudah disusun." },
  { id: "L-002", tanggal: "2024-01-12", jenisLayanan: "Bimbingan Kelompok", nisn: "0108765432", namaSiswa: "Dian Safitri Gewab", kelas: "VIII-B", topik: "Manajemen Waktu", konselor: "Dra. Sri Wahyuni, M.Pd.", uraian: "Sosialisasi teknik manajemen waktu untuk persiapan ujian akhir semester.", hasil: "Seluruh peserta memahami teknik time blocking dan membuat jadwal belajar." },
  { id: "L-003", tanggal: "2024-01-15", jenisLayanan: "Bimbingan Pribadi", nisn: "0087654324", namaSiswa: "Rika Astuti", kelas: "VIII-B", topik: "Masalah Keluarga", konselor: "Marlina Gewab, S.Psi.", uraian: "Konsultasi mengenai konflik dengan orang tua tentang pemilihan jurusan SMA.", hasil: "Siswa mendapatkan strategi komunikasi yang lebih baik dengan orang tua." },
  { id: "L-004", tanggal: "2024-01-18", jenisLayanan: "Bimbingan Karier", nisn: "0087654325", namaSiswa: "Budi Hartono", kelas: "IX-A", topik: "Pilihan Jurusan", konselor: "Drs. Bambang Sutrisno", uraian: "Orientasi minat dan bakat untuk pemilihan jurusan SMA/SMK.", hasil: "Siswa mendapat rekomendasi jurusan sesuai minat di bidang Teknik Informatika." },
  { id: "L-005", tanggal: "2024-01-20", jenisLayanan: "Konseling Individual", nisn: "0087654327", namaSiswa: "Muhammad Fadil", kelas: "VIII-A", topik: "Masalah Teman Sebaya", konselor: "Dra. Sri Wahyuni, M.Pd.", uraian: "Kasus perkelahian dengan teman sekelas. Siswa merasa terprovokasi.", hasil: "Mediasi dilakukan. Kedua siswa saling memaafkan. Komitmen untuk tidak mengulangi." },
];

const DEFAULT_ASESMEN: AsesmenSiswa[] = [
  { id: "A-001", tanggal: "2024-01-08", nisn: "0098234121", namaSiswa: "Ahmad Rifai Uswanas", kelas: "IX-A", jenisAsesmen: "Tes Minat Bakat", hasil: "Minat pada bidang Teknologi dan Sains. Bakat: Analitis, Problem Solving. Rekomendasi jurusan: IPA atau Teknik Komputer." },
  { id: "A-002", tanggal: "2024-01-10", nisn: "0108765432", namaSiswa: "Dian Safitri Gewab", kelas: "VIII-B", jenisAsesmen: "Tes Gaya Belajar", hasil: "Gaya belajar Visual-Auditori. Belajar lebih efektif melalui diagram, mind map, dan diskusi kelompok." },
  { id: "A-003", tanggal: "2024-01-12", nisn: "0087654323", namaSiswa: "Yulianus Kmur", kelas: "VII-A", jenisAsesmen: "Daftar Cek Masalah", hasil: "Tidak ada masalah signifikan. Perlu monitoring motivasi belajar dan kehadiran." },
  { id: "A-004", tanggal: "2024-01-15", nisn: "0087654324", namaSiswa: "Rika Astuti", kelas: "VIII-B", jenisAsesmen: "Tes Gaya Belajar", hasil: "Gaya belajar Kinestetik. Belajar lebih efektif melalui aktivitas langsung dan praktek." },
];

const DEFAULT_SURAT: SuratBK[] = [
  { id: "S-001", nomorSurat: "001/SMPN4-FK/BK/I/2024", tanggal: "2024-01-12", jenisSurat: "Surat Panggilan Siswa", nisn: "0087654327", namaSiswa: "Muhammad Fadil", kelas: "VIII-A", detail: "Panggilan untuk mediasi akibat kasus perkelahian dengan teman sekelas." },
  { id: "S-002", nomorSurat: "002/SMPN4-FK/BK/I/2024", tanggal: "2024-01-15", jenisSurat: "Surat Keterangan", nisn: "0098234121", namaSiswa: "Ahmad Rifai Uswanas", kelas: "IX-A", detail: "Keterangan telah mengikuti program bimbingan konseling dan dinyatakan baik." },
  { id: "S-003", nomorSurat: "003/SMPN4-FK/BK/I/2024", tanggal: "2024-01-18", jenisSurat: "Surat Pernyataan", nisn: "0087654327", namaSiswa: "Muhammad Fadil", kelas: "VIII-A", detail: "Pernyataan tidak akan mengulangi perbuatan yang telah dilakukan." },
];

const DEFAULT_JADWAL: JadwalKonseling[] = [
  { id: "J-001", tanggal: "2024-01-22", waktu: "08:00 - 09:00", nisn: "0098234121", namaSiswa: "Ahmad Rifai Uswanas", kelas: "IX-A", nipGuru: "198506122010012005", namaGuru: "Marlina Gewab, S.Psi.", tipeKonseling: "Individu", statusKehadiran: "Menunggu", keterangan: "Konsultasi persiapan ujian" },
  { id: "J-002", tanggal: "2024-01-22", waktu: "09:00 - 10:00", nisn: "0108765432", namaSiswa: "Dian Safitri Gewab", kelas: "VIII-B", nipGuru: "197805152005012001", namaGuru: "Dra. Sri Wahyuni, M.Pd.", tipeKonseling: "Individu", statusKehadiran: "Menunggu", keterangan: "Follow up asesmen gaya belajar" },
  { id: "J-003", tanggal: "2024-01-23", waktu: "10:00 - 11:00", nisn: "0087654325", namaSiswa: "Budi Hartono", kelas: "IX-A", nipGuru: "198008202003121002", namaGuru: "Drs. Bambang Sutrisno", tipeKonseling: "Individu", statusKehadiran: "Hadir", keterangan: "Konsultasi pilihan jurusan" },
  { id: "J-004", tanggal: "2024-01-24", waktu: "08:00 - 09:00", nisn: "0087654324", namaSiswa: "Rika Astuti", kelas: "VIII-B", nipGuru: "198506122010012005", namaGuru: "Marlina Gewab, S.Psi.", tipeKonseling: "Individu", statusKehadiran: "Menunggu", keterangan: "Konsultasi masalah keluarga" },
  { id: "J-005", tanggal: "2024-01-25", waktu: "13:00 - 14:00", nisn: "0087654327", namaSiswa: "Muhammad Fadil", kelas: "VIII-A", nipGuru: "198506122010012005", namaGuru: "Marlina Gewab, S.Psi.", tipeKonseling: "Individu", statusKehadiran: "Tidak Hadir", keterangan: "Follow up kasus perkelahian" },
];

const DEFAULT_KASUS: BukuKasus[] = [
  { id: "K-001", tanggal: "2024-01-05", nisn: "0087654327", namaSiswa: "Muhammad Fadil", kelas: "VIII-A", jenisKasus: "Sedang", status: "Dalam Proses", deskripsiKasus: "Perkelahian dengan teman sekelas akibat provokasi. Siswa menunjukkan emosi yang sulit dikontrol.", tindakLanjut: "Mediasi dengan siswa terkait, pemanggilan orang tua, dan pendampingan intensif." },
  { id: "K-002", tanggal: "2024-01-08", nisn: "0087654325", namaSiswa: "Budi Hartono", kelas: "IX-A", jenisKasus: "Ringan", status: "Selesai", deskripsiKasus: "Penurunan motivasi belajar menjelang ujian nasional. Sering tidak mengerjakan tugas.", tindakLanjut: "Konseling motivasi, pembuatan jadwal belajar, dan monitoring mingguan." },
  { id: "K-003", tanggal: "2024-01-10", nisn: "0087654323", namaSiswa: "Yulianus Kmur", kelas: "VII-A", jenisKasus: "Ringan", status: "Dalam Proses", deskripsiKasus: "Sering terlambat masuk sekolah tanpa keterangan yang jelas.", tindakLanjut: "Pemanggilan orang tua untuk koordinasi pengawasan di rumah." },
  { id: "K-004", tanggal: "2024-01-12", nisn: "0108765432", namaSiswa: "Dian Safitri Gewab", kelas: "VIII-B", jenisKasus: "Ringan", status: "Selesai", deskripsiKasus: "Kesulitan manajemen waktu dalam belajar dan mengerjakan tugas.", tindakLanjut: "Bimbingan manajemen waktu dan pembuatan jadwal belajar yang terstruktur." },
];

const DEFAULT_HOMEVISIT: HomeVisit[] = [
  { id: "H-001", tanggalKunjungan: "2024-01-18", nisn: "0087654327", namaSiswa: "Muhammad Fadil", kelas: "VIII-A", petugas: "Marlina Gewab, S.Psi.", tujuanKunjungan: "Follow up kasus perkelahian dan melihat kondisi lingkungan keluarga", alamat: "Wagom Utara, Distrik Fakfak", temuan: "Orang tua sudah mengetahui kasus anaknya. Kondisi ekonomi cukup. Anak mendapatkan pengawasan yang kurang karena orang tua bekerja.", rekomendasi: "Orang tua perlu meluangkan lebih banyak waktu untuk pendampingan belajar. Komunikasi rutin dengan guru BK." },
  { id: "H-002", tanggalKunjungan: "2024-01-20", nisn: "0087654323", namaSiswa: "Yulianus Kmur", kelas: "VII-A", petugas: "Dra. Sri Wahyuni, M.Pd.", tujuanKunjungan: "Pemantauan keterlambatan masuk sekolah", alamat: "Wagom Selatan, Distrik Fakfak", temuan: "Jarak rumah ke sekolah cukup jauh. Siswa harus berjalan kaki. Orang tua membantu mendorong semangat anak.", rekomendasi: "Pertimbangkan solusi transportasi. Berikan apresiasi jika siswa tepat waktu." },
];

// Format tanggal ke format Indonesia
export function formatTanggalIndonesia(date?: Date | string): string {
  const now = date ? new Date(date) : new Date();
  const tanggal = now.getDate();
  const bulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'][now.getMonth()];
  const tahun = now.getFullYear();
  return `${tanggal} ${bulan} ${tahun}`;
}

// Format tanggal untuk ditampilkan di tabel
export function formatTanggalTabel(dateString: string): string {
  if (!dateString) return '-';
  try {
    return formatTanggalIndonesia(new Date(dateString + 'T00:00:00'));
  } catch {
    return dateString;
  }
}

// Helper untuk local storage
function getStoredData<T>(key: string, defaultValue: T): T {
  const stored = localStorage.getItem(`bk_satudata_${key}`);
  if (!stored) {
    localStorage.setItem(`bk_satudata_${key}`, JSON.stringify(defaultValue));
    return defaultValue;
  }
  try {
    return JSON.parse(stored) as T;
  } catch {
    return defaultValue;
  }
}

function setStoredData<T>(key: string, data: T): void {
  localStorage.setItem(`bk_satudata_${key}`, JSON.stringify(data));
}

// Database functions
export const DB = {
  // Identitas Sekolah
  getIdentitas(): IdentitasSekolah {
    return getStoredData('identitas', DEFAULT_IDENTITAS);
  },

  saveIdentitas(data: IdentitasSekolah): void {
    setStoredData('identitas', data);
  },

  // Siswa
  getSiswa(): Siswa[] {
    return getStoredData('siswa', DEFAULT_SISWA);
  },

  addSiswa(siswa: Omit<Siswa, 'id' | 'createdAt'>): Siswa {
    const list = this.getSiswa();
    if (list.some(s => s.nisn === siswa.nisn)) {
      throw new Error(`NISN ${siswa.nisn} sudah terdaftar!`);
    }
    const newItem: Siswa = { ...siswa, id: siswa.nisn, createdAt: new Date().toISOString() };
    list.push(newItem);
    setStoredData('siswa', list);
    return newItem;
  },

  updateSiswa(id: string, data: Partial<Siswa>): Siswa {
    const list = this.getSiswa();
    const index = list.findIndex(s => s.id === id);
    if (index === -1) throw new Error("Siswa tidak ditemukan");
    const updated = { ...list[index], ...data, id: data.nisn || list[index].id };
    list[index] = updated;
    setStoredData('siswa', list);
    return updated;
  },

  deleteSiswa(id: string): void {
    const list = this.getSiswa();
    setStoredData('siswa', list.filter(s => s.id !== id));
  },

  importSiswa(siswaList: Omit<Siswa, 'id' | 'createdAt'>[]): number {
    const list = this.getSiswa();
    const existing = new Set(list.map(s => s.nisn));
    let imported = 0;
    siswaList.forEach(s => {
      if (!existing.has(s.nisn)) {
        list.push({ ...s, id: s.nisn, createdAt: new Date().toISOString() });
        imported++;
      }
    });
    if (imported > 0) {
      setStoredData('siswa', list);
    }
    return imported;
  },

  // Guru BK
  getGuru(): GuruBK[] {
    return getStoredData('guru', DEFAULT_GURU);
  },

  addGuru(guru: Omit<GuruBK, 'id' | 'createdAt'>): GuruBK {
    const list = this.getGuru();
    const item = { ...guru, id: guru.nip, createdAt: new Date().toISOString() };
    list.push(item);
    setStoredData('guru', list);
    return item;
  },

  updateGuru(id: string, data: Partial<GuruBK>): GuruBK {
    const list = this.getGuru();
    const idx = list.findIndex(g => g.id === id);
    list[idx] = { ...list[idx], ...data };
    setStoredData('guru', list);
    return list[idx];
  },

  deleteGuru(id: string): void {
    setStoredData('guru', this.getGuru().filter(g => g.id !== id));
  },

  // Kelas
  getKelas(): Kelas[] {
    return getStoredData('kelas', DEFAULT_KELAS);
  },

  addKelas(kelas: Omit<Kelas, 'id' | 'createdAt'>): Kelas {
    const list = this.getKelas();
    const item = { ...kelas, id: kelas.namaKelas, createdAt: new Date().toISOString() };
    list.push(item);
    setStoredData('kelas', list);
    return item;
  },

  updateKelas(id: string, data: Partial<Kelas>): Kelas {
    const list = this.getKelas();
    const idx = list.findIndex(k => k.id === id);
    list[idx] = { ...list[idx], ...data };
    setStoredData('kelas', list);
    return list[idx];
  },

  deleteKelas(id: string): void {
    setStoredData('kelas', this.getKelas().filter(k => k.id !== id));
  },

  // Layanan BK
  getLayanan(): LayananBK[] {
    return getStoredData('layanan', DEFAULT_LAYANAN);
  },

  addLayanan(l: Omit<LayananBK, 'id' | 'createdAt'>): LayananBK {
    const list = this.getLayanan();
    const item = { ...l, id: `L-${Date.now()}`, createdAt: new Date().toISOString() };
    list.push(item);
    setStoredData('layanan', list);
    return item;
  },

  updateLayanan(id: string, data: Partial<LayananBK>): LayananBK {
    const list = this.getLayanan();
    const idx = list.findIndex(x => x.id === id);
    list[idx] = { ...list[idx], ...data };
    setStoredData('layanan', list);
    return list[idx];
  },

  deleteLayanan(id: string): void {
    const list = this.getLayanan();
    setStoredData('layanan', list.filter(x => x.id !== id));
  },

  // Asesmen
  getAsesmen(): AsesmenSiswa[] {
    return getStoredData('asesmen', DEFAULT_ASESMEN);
  },

  addAsesmen(a: Omit<AsesmenSiswa, 'id' | 'createdAt'>): AsesmenSiswa {
    const list = this.getAsesmen();
    const item = { ...a, id: `A-${Date.now()}`, createdAt: new Date().toISOString() };
    list.push(item);
    setStoredData('asesmen', list);
    return item;
  },

  updateAsesmen(id: string, data: Partial<AsesmenSiswa>): AsesmenSiswa {
    const list = this.getAsesmen();
    const index = list.findIndex(a => a.id === id);
    if (index === -1) throw new Error("Asesmen tidak ditemukan!");
    const updated = { ...list[index], ...data };
    list[index] = updated;
    setStoredData('asesmen', list);
    return updated;
  },

  deleteAsesmen(id: string): void {
    const list = this.getAsesmen();
    setStoredData('asesmen', list.filter(x => x.id !== id));
  },

  // Surat
  getSurat(): SuratBK[] {
    return getStoredData('surat', DEFAULT_SURAT);
  },

  addSurat(s: Omit<SuratBK, 'id' | 'createdAt'>): SuratBK {
    const list = this.getSurat();
    const item = { ...s, id: `S-${Date.now()}`, createdAt: new Date().toISOString() };
    list.push(item);
    setStoredData('surat', list);
    return item;
  },

  deleteSurat(id: string): void {
    const list = this.getSurat();
    setStoredData('surat', list.filter(x => x.id !== id));
  },

  // Jadwal
  getJadwal(): JadwalKonseling[] {
    return getStoredData('jadwal', DEFAULT_JADWAL);
  },

  addJadwal(j: Omit<JadwalKonseling, 'id' | 'createdAt'>): JadwalKonseling {
    const list = this.getJadwal();
    const item = { ...j, id: `J-${Date.now()}`, createdAt: new Date().toISOString() };
    list.push(item);
    setStoredData('jadwal', list);
    return item;
  },

  updateJadwal(id: string, data: Partial<JadwalKonseling>): JadwalKonseling {
    const list = this.getJadwal();
    const idx = list.findIndex(x => x.id === id);
    list[idx] = { ...list[idx], ...data };
    setStoredData('jadwal', list);
    return list[idx];
  },

  deleteJadwal(id: string): void {
    setStoredData('jadwal', this.getJadwal().filter(x => x.id !== id));
  },

  // Kasus
  getKasus(): BukuKasus[] {
    return getStoredData('kasus', DEFAULT_KASUS);
  },

  addKasus(k: Omit<BukuKasus, 'id' | 'createdAt'>): BukuKasus {
    const list = this.getKasus();
    const item = { ...k, id: `K-${Date.now()}`, createdAt: new Date().toISOString() };
    list.push(item);
    setStoredData('kasus', list);
    return item;
  },

  updateKasus(id: string, data: Partial<BukuKasus>): BukuKasus {
    const list = this.getKasus();
    const idx = list.findIndex(x => x.id === id);
    list[idx] = { ...list[idx], ...data };
    setStoredData('kasus', list);
    return list[idx];
  },

  deleteKasus(id: string): void {
    setStoredData('kasus', this.getKasus().filter(x => x.id !== id));
  },

  // Home Visit
  getHomeVisit(): HomeVisit[] {
    return getStoredData('homevisit', DEFAULT_HOMEVISIT);
  },

  addHomeVisit(v: Omit<HomeVisit, 'id' | 'createdAt'>): HomeVisit {
    const list = this.getHomeVisit();
    const item = { ...v, id: `H-${Date.now()}`, createdAt: new Date().toISOString() };
    list.push(item);
    setStoredData('homevisit', list);
    return item;
  },

  updateHomeVisit(id: string, data: Partial<HomeVisit>): HomeVisit {
    const list = this.getHomeVisit();
    const idx = list.findIndex(x => x.id === id);
    list[idx] = { ...list[idx], ...data };
    setStoredData('homevisit', list);
    return list[idx];
  },

  deleteHomeVisit(id: string): void {
    setStoredData('homevisit', this.getHomeVisit().filter(x => x.id !== id));
  },

  // Reset Module
  resetModule(moduleKey: string): void {
    const defaults: Record<string, any[]> = {
      siswa: [],
      guru: [],
      kelas: [],
      layanan: [],
      asesmen: [],
      surat: [],
      jadwal: [],
      kasus: [],
      homevisit: []
    };
    setStoredData(moduleKey, defaults[moduleKey] || []);
  },

  // Get Activities
  getActivities(): Array<{ type: string; title: string; desc: string; time: string }> {
    const activities: Array<{ type: string; title: string; desc: string; time: string }> = [];
    
    // Recent layanan
    this.getLayanan().slice(-5).reverse().forEach(l => {
      activities.push({
        type: l.jenisLayanan,
        title: `Layanan ${l.jenisLayanan}`,
        desc: `${l.namaSiswa} - ${l.topik}`,
        time: l.tanggal
      });
    });
    
    // Recent kasus
    this.getKasus().slice(-3).reverse().forEach(k => {
      activities.push({
        type: 'Kasus',
        title: `Kasus ${k.jenisKasus}`,
        desc: `${k.namaSiswa} - ${k.status}`,
        time: k.tanggal
      });
    });

    return activities.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()).slice(0, 10);
  }
};
