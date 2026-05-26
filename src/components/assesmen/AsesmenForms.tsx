import { useState } from 'react';
import { Printer } from 'lucide-react';
import { Siswa } from '../../types';
import { DB, formatTanggalTabel } from '../../utils/db';
import { cn } from '../../utils/cn';

// Definisi 11 Kategori DCM dengan 20 pertanyaan masing-masing
export const DCM_DATA = [
  { code: 'A', name: 'KESEHATAN', questions: [
    {id: 'A-1', soal: 'Saya sering sakit kepala'}, {id: 'A-2', soal: 'Saya mudah merasa lelah'}, {id: 'A-3', soal: 'Saya kurang tidur / sulit tidur nyenyak'}, {id: 'A-4', soal: 'Saya kurang nafsu makan'}, {id: 'A-5', soal: 'Saya memiliki gangguan penglihatan'}, {id: 'A-6', soal: 'Saya memiliki gangguan pendengaran'}, {id: 'A-7', soal: 'Saya merasa kondisi tubuh kurang fit'}, {id: 'A-8', soal: 'Saya sering masuk angin / mudah sakit'}, {id: 'A-9', soal: 'Saya sering pusing saat belajar'}, {id: 'A-10', soal: 'Saya memiliki penyakit yang harus dirawat rutin'}, {id: 'A-11', soal: 'Saya jarang berolahraga'}, {id: 'A-12', soal: 'Saya kurang menjaga kebersihan diri'}, {id: 'A-13', soal: 'Saya sering mengalami sakit perut / maag'}, {id: 'A-14', soal: 'Berat badan saya tidak ideal (terlalu kurus / gemuk)'}, {id: 'A-15', soal: 'Saya sering batuk-pilek berkepanjangan'}, {id: 'A-16', soal: 'Saya merasa tidak sehat akhir-akhir ini'}, {id: 'A-17', soal: 'Saya sering tidak sarapan pagi'}, {id: 'A-18', soal: 'Saya pernah / sering merokok'}, {id: 'A-19', soal: 'Saya kurang minum air putih setiap hari'}, {id: 'A-20', soal: 'Saya sulit konsentrasi karena masalah kesehatan'}
  ] },
  { code: 'B', name: 'KEADAAN KEHIDUPAN EKONOMI', questions: [
    {id: 'B-1', soal: 'Uang saku saya kurang mencukupi'}, {id: 'B-2', soal: 'Penghasilan orang tua saya tidak menentu'}, {id: 'B-3', soal: 'Saya terpaksa membantu mencari nafkah'}, {id: 'B-4', soal: 'Saya kesulitan membayar biaya sekolah'}, {id: 'B-5', soal: 'Saya tidak punya alat / buku belajar yang memadai'}, {id: 'B-6', soal: 'Keluarga saya memiliki banyak hutang'}, {id: 'B-7', soal: 'Saya iri melihat teman yang lebih mampu'}, {id: 'B-8', soal: 'Saya tidak punya seragam / sepatu yang layak'}, {id: 'B-9', soal: 'Saya bekerja sambilan karena kebutuhan ekonomi'}, {id: 'B-10', soal: 'Saya malu dengan keadaan ekonomi keluarga'}, {id: 'B-11', soal: 'Saya tidak punya uang untuk transportasi'}, {id: 'B-12', soal: 'Saya kesulitan membeli pulsa / kuota internet untuk belajar'}, {id: 'B-13', soal: 'Saya menumpang tinggal di rumah saudara'}, {id: 'B-14', soal: 'Saya tidak punya tempat belajar yang nyaman di rumah'}, {id: 'B-15', soal: 'Saya jarang bisa jajan di sekolah'}, {id: 'B-16', soal: 'Orang tua saya menganggur'}, {id: 'B-17', soal: 'Saya khawatir tidak bisa melanjutkan sekolah karena biaya'}, {id: 'B-18', soal: 'Saya merasa terbebani biaya kegiatan sekolah'}, {id: 'B-19', soal: 'Pendapatan keluarga sebagian besar untuk biaya pengobatan'}, {id: 'B-20', soal: 'Saya harus menabung sendiri untuk kebutuhan sekolah'}
  ] },
  { code: 'C', name: 'REKREASI', questions: [
    {id: 'C-1', soal: 'Saya kurang waktu untuk rekreasi'}, {id: 'C-2', soal: 'Saya tidak punya hobi yang jelas'}, {id: 'C-3', soal: 'Saya jarang berolahraga untuk hiburan'}, {id: 'C-4', soal: 'Hiburan saya kurang sehat'}, {id: 'C-5', soal: 'Saya bingung mengisi waktu luang'}, {id: 'C-6', soal: 'Orang tua tidak memberi kesempatan untuk rekreasi'}, {id: 'C-7', soal: 'Saya terlalu banyak menghabiskan waktu untuk gawai'}, {id: 'C-8', soal: 'Saya kecanduan game online'}, {id: 'C-9', soal: 'Saya kecanduan media sosial'}, {id: 'C-10', soal: 'Saya tidak punya teman untuk berekreasi bersama'}, {id: 'C-11', soal: 'Saya jarang mengikuti kegiatan ekstrakurikuler'}, {id: 'C-12', soal: 'Saya bosan dengan rutinitas sehari-hari'}, {id: 'C-13', soal: 'Saya sulit menikmati liburan'}, {id: 'C-14', soal: 'Saya tidak diperbolehkan keluar rumah untuk hiburan'}, {id: 'C-15', soal: 'Saya merasa hobi saya tidak didukung keluarga'}, {id: 'C-16', soal: 'Saya jarang membaca buku selain pelajaran'}, {id: 'C-17', soal: 'Saya tidak punya alat / sarana untuk hobi saya'}, {id: 'C-18', soal: 'Saya merasa waktu istirahat saya kurang'}, {id: 'C-19', soal: 'Saya sulit menikmati hari libur tanpa beban tugas'}, {id: 'C-20', soal: 'Saya kurang piknik / berekreasi bersama keluarga'}
  ] },
  { code: 'D', name: 'KEHIDUPAN SOSIAL', questions: [
    {id: 'D-1', soal: 'Saya sulit bergaul dengan teman'}, {id: 'D-2', soal: 'Saya tidak aktif dalam organisasi sekolah'}, {id: 'D-3', soal: 'Saya merasa dikucilkan teman'}, {id: 'D-4', soal: 'Saya canggung dalam pergaulan'}, {id: 'D-5', soal: 'Saya takut berbicara di depan umum'}, {id: 'D-6', soal: 'Saya kurang berperan dalam kegiatan masyarakat'}, {id: 'D-7', soal: 'Saya sulit mempercayai orang lain'}, {id: 'D-8', soal: 'Saya merasa minder bila bertemu orang baru'}, {id: 'D-9', soal: 'Saya sering konflik dengan teman'}, {id: 'D-10', soal: 'Saya merasa tidak punya sahabat dekat'}, {id: 'D-11', soal: 'Saya sulit menolak ajakan teman walau buruk'}, {id: 'D-12', soal: 'Saya sering menjadi korban bullying'}, {id: 'D-13', soal: 'Saya pernah melakukan bullying pada teman'}, {id: 'D-14', soal: 'Saya tidak nyaman bekerja dalam kelompok'}, {id: 'D-15', soal: 'Saya sulit menyampaikan pendapat'}, {id: 'D-16', soal: 'Saya sulit memimpin kelompok'}, {id: 'D-17', soal: 'Saya tidak tahu cara berorganisasi yang baik'}, {id: 'D-18', soal: 'Saya merasa pendapat saya tidak dihargai'}, {id: 'D-19', soal: 'Saya kurang aktif di lingkungan rumah'}, {id: 'D-20', soal: 'Saya sulit beradaptasi dengan lingkungan baru'}
  ] },
  { code: 'E', name: 'HUBUNGAN PRIBADI', questions: [
    {id: 'E-1', soal: 'Saya merasa minder / kurang percaya diri'}, {id: 'E-2', soal: 'Saya mudah tersinggung'}, {id: 'E-3', soal: 'Saya merasa kesepian'}, {id: 'E-4', soal: 'Saya pemurung / mudah sedih'}, {id: 'E-5', soal: 'Saya sulit mengendalikan emosi'}, {id: 'E-6', soal: 'Saya merasa tidak puas dengan diri sendiri'}, {id: 'E-7', soal: 'Saya sering merasa cemas tanpa sebab'}, {id: 'E-8', soal: 'Saya pernah berpikir untuk menyakiti diri sendiri'}, {id: 'E-9', soal: 'Saya merasa tidak ada yang memahami saya'}, {id: 'E-10', soal: 'Saya sulit mengambil keputusan'}, {id: 'E-11', soal: 'Saya mudah putus asa'}, {id: 'E-12', soal: 'Saya merasa rendah diri dengan penampilan saya'}, {id: 'E-13', soal: 'Saya sering merasa marah tanpa sebab jelas'}, {id: 'E-14', soal: 'Saya pendendam terhadap orang yang menyakiti saya'}, {id: 'E-15', soal: 'Saya merasa hidup saya tidak berarti'}, {id: 'E-16', soal: 'Saya sulit memaafkan diri sendiri'}, {id: 'E-17', soal: 'Saya sering iri pada orang lain'}, {id: 'E-18', soal: 'Saya merasa tertekan oleh banyak hal'}, {id: 'E-19', soal: 'Saya sulit merasa bahagia'}, {id: 'E-20', soal: 'Saya merasa diri saya berbeda dari teman sebaya'}
  ] },
  { code: 'F', name: 'MUDA-MUDI', questions: [
    {id: 'F-1', soal: 'Saya bingung dalam pergaulan dengan lawan jenis'}, {id: 'F-2', soal: 'Saya merasa terganggu dengan masalah pacaran'}, {id: 'F-3', soal: 'Saya iri dengan teman yang sudah punya pacar'}, {id: 'F-4', soal: 'Saya cemas terhadap perubahan fisik saya'}, {id: 'F-5', soal: 'Saya bingung tentang norma pergaulan muda-mudi'}, {id: 'F-6', soal: 'Saya kesulitan menolak ajakan teman lawan jenis'}, {id: 'F-7', soal: 'Saya merasa malu dengan perubahan tubuh saya'}, {id: 'F-8', soal: 'Saya tidak tahu cara bersikap dengan lawan jenis'}, {id: 'F-9', soal: 'Saya pernah patah hati'}, {id: 'F-10', soal: 'Pacar saya mengganggu konsentrasi belajar'}, {id: 'F-11', soal: 'Saya tertekan oleh tuntutan pacar'}, {id: 'F-12', soal: 'Saya bingung membedakan cinta dan kagum'}, {id: 'F-13', soal: 'Saya merasa belum siap berpacaran tetapi diajak'}, {id: 'F-14', soal: 'Saya pernah menerima ajakan yang tidak senonoh'}, {id: 'F-15', soal: 'Saya pernah melihat / membaca konten dewasa'}, {id: 'F-16', soal: 'Saya cemburu berlebihan terhadap pacar'}, {id: 'F-17', soal: 'Saya sulit menjaga jarak dengan lawan jenis'}, {id: 'F-18', soal: 'Orang tua melarang saya berteman dengan lawan jenis'}, {id: 'F-19', soal: 'Saya merasa tertarik pada teman dekat saya'}, {id: 'F-20', soal: 'Saya sulit fokus karena memikirkan lawan jenis'}
  ] },
  { code: 'G', name: 'KEHIDUPAN KELUARGA', questions: [
    {id: 'G-1', soal: 'Komunikasi dengan orang tua kurang baik'}, {id: 'G-2', soal: 'Saya sering bertengkar dengan saudara'}, {id: 'G-3', soal: 'Orang tua saya bercerai / berpisah'}, {id: 'G-4', soal: 'Saya merasa kurang diperhatikan keluarga'}, {id: 'G-5', soal: 'Ada konflik di rumah saya'}, {id: 'G-6', soal: 'Saya merasa tertekan oleh tuntutan orang tua'}, {id: 'G-7', soal: 'Orang tua saya sering bertengkar'}, {id: 'G-8', soal: 'Saya tinggal jauh dari orang tua'}, {id: 'G-9', soal: 'Salah satu orang tua saya telah meninggal'}, {id: 'G-10', soal: 'Saya merasa dibanding-bandingkan dengan saudara'}, {id: 'G-11', soal: 'Saya tidak akrab dengan ayah / ibu'}, {id: 'G-12', soal: 'Saya jarang makan bersama keluarga'}, {id: 'G-13', soal: 'Saya merasa orang tua terlalu mengatur'}, {id: 'G-14', soal: 'Saya merasa orang tua kurang peduli pendidikan saya'}, {id: 'G-15', soal: 'Saya pernah mendapat kekerasan di rumah'}, {id: 'G-16', soal: 'Saya menanggung tanggung jawab rumah tangga yang berat'}, {id: 'G-17', soal: 'Saya merasa sumpek di rumah'}, {id: 'G-18', soal: 'Rumah saya kurang nyaman untuk belajar'}, {id: 'G-19', soal: 'Saya jarang bercerita kepada orang tua'}, {id: 'G-20', soal: 'Orang tua saya bekerja terlalu sibuk'}
  ] },
  { code: 'H', name: 'AGAMA DAN MORAL', questions: [
    {id: 'H-1', soal: 'Saya kurang rajin beribadah'}, {id: 'H-2', soal: 'Saya ragu terhadap ajaran agama'}, {id: 'H-3', soal: 'Saya sering melanggar norma agama'}, {id: 'H-4', soal: 'Saya kurang memahami ajaran agama saya'}, {id: 'H-5', soal: 'Saya terpengaruh perilaku tidak bermoral'}, {id: 'H-6', soal: 'Lingkungan saya kurang mendukung kehidupan beragama'}, {id: 'H-7', soal: 'Saya pernah berbohong kepada orang tua / guru'}, {id: 'H-8', soal: 'Saya pernah menyontek saat ulangan'}, {id: 'H-9', soal: 'Saya pernah mengambil barang yang bukan milik saya'}, {id: 'H-10', soal: 'Saya sulit menjalankan ibadah secara rutin'}, {id: 'H-11', soal: 'Saya jarang mengikuti kegiatan keagamaan'}, {id: 'H-12', soal: 'Saya merasa kurang mengenal Tuhan'}, {id: 'H-13', soal: 'Saya pernah berkata kasar / kotor'}, {id: 'H-14', soal: 'Saya sulit memaafkan kesalahan orang lain'}, {id: 'H-15', soal: 'Saya pernah melihat hal-hal yang melanggar norma'}, {id: 'H-16', soal: 'Saya bingung membedakan baik dan buruk'}, {id: 'H-17', soal: 'Saya merasa lemah iman akhir-akhir ini'}, {id: 'H-18', soal: 'Saya jarang berdoa sebelum melakukan sesuatu'}, {id: 'H-19', soal: 'Saya pernah merasa malu untuk beribadah'}, {id: 'H-20', soal: 'Saya menjalankan ibadah hanya karena disuruh'}
  ] },
  { code: 'I', name: 'PENYESUAIAN SEKOLAH', questions: [
    {id: 'I-1', soal: 'Saya kurang senang dengan suasana sekolah'}, {id: 'I-2', soal: 'Saya sering melanggar tata tertib sekolah'}, {id: 'I-3', soal: 'Saya tidak akrab dengan guru'}, {id: 'I-4', soal: 'Saya merasa fasilitas sekolah kurang memadai'}, {id: 'I-5', soal: 'Saya sulit menyesuaikan diri dengan teman sekelas'}, {id: 'I-6', soal: 'Saya sering terlambat masuk sekolah'}, {id: 'I-7', soal: 'Saya pernah membolos sekolah'}, {id: 'I-8', soal: 'Saya tidak menyukai beberapa guru'}, {id: 'I-9', soal: 'Saya merasa tidak punya teman di kelas'}, {id: 'I-10', soal: 'Saya merasa pelajaran membosankan'}, {id: 'I-11', soal: 'Saya tidak nyaman dengan jadwal sekolah'}, {id: 'I-12', soal: 'Saya merasa tertekan oleh peraturan sekolah'}, {id: 'I-13', soal: 'Saya sering dimarahi guru'}, {id: 'I-14', soal: 'Saya pernah dihukum karena pelanggaran'}, {id: 'I-15', soal: 'Saya merasa kelas saya tidak kondusif'}, {id: 'I-16', soal: 'Saya merasa kantin / lingkungan sekolah kurang bersih'}, {id: 'I-17', soal: 'Saya tidak tertarik mengikuti upacara'}, {id: 'I-18', soal: 'Saya merasa malu memakai seragam sekolah'}, {id: 'I-19', soal: 'Saya ingin pindah ke sekolah lain'}, {id: 'I-20', soal: 'Saya merasa tidak diakui di sekolah'}
  ] },
  { code: 'J', name: 'MASA DEPAN', questions: [
    {id: 'J-1', soal: 'Saya bingung memilih jurusan / sekolah lanjutan'}, {id: 'J-2', soal: 'Saya belum punya cita-cita yang jelas'}, {id: 'J-3', soal: 'Saya cemas memikirkan masa depan'}, {id: 'J-4', soal: 'Saya tidak tahu minat dan bakat saya'}, {id: 'J-5', soal: 'Saya merasa kemampuan saya terbatas'}, {id: 'J-6', soal: 'Kondisi keluarga menghambat cita-cita saya'}, {id: 'J-7', soal: 'Saya takut tidak diterima di sekolah lanjutan'}, {id: 'J-8', soal: 'Saya khawatir tidak dapat pekerjaan kelak'}, {id: 'J-9', soal: 'Saya bingung memilih karier yang sesuai'}, {id: 'J-10', soal: 'Cita-cita saya tidak didukung orang tua'}, {id: 'J-11', soal: 'Saya tidak punya gambaran tentang dunia kerja'}, {id: 'J-12', soal: 'Saya merasa tertinggal dibanding teman'}, {id: 'J-13', soal: 'Saya khawatir nilai saya tidak cukup'}, {id: 'J-14', soal: 'Saya tidak punya panutan untuk meraih cita-cita'}, {id: 'J-15', soal: 'Saya merasa cita-cita saya terlalu tinggi'}, {id: 'J-16', soal: 'Saya sering berubah-ubah cita-cita'}, {id: 'J-17', soal: 'Saya tidak yakin pada kemampuan diri'}, {id: 'J-18', soal: 'Saya bingung antara melanjutkan studi atau bekerja'}, {id: 'J-19', soal: 'Saya kurang informasi tentang perguruan tinggi'}, {id: 'J-20', soal: 'Saya merasa belum siap menghadapi masa depan'}
  ] },
  { code: 'K', name: 'KURIKULUM', questions: [
    {id: 'K-1', soal: 'Pelajaran di sekolah terlalu berat'}, {id: 'K-2', soal: 'Saya kesulitan mengikuti beberapa mata pelajaran'}, {id: 'K-3', soal: 'Tugas-tugas sekolah terlalu banyak'}, {id: 'K-4', soal: 'Saya kurang punya cara belajar yang efektif'}, {id: 'K-5', soal: 'Saya cepat bosan saat belajar'}, {id: 'K-6', soal: 'Saya sulit memahami metode mengajar guru'}, {id: 'K-7', soal: 'Saya sulit konsentrasi saat di kelas'}, {id: 'K-8', soal: 'Saya sering mengantuk di kelas'}, {id: 'K-9', soal: 'Saya tidak punya jadwal belajar di rumah'}, {id: 'K-10', soal: 'Saya jarang mengulang pelajaran di rumah'}, {id: 'K-11', soal: 'Saya sulit memahami pelajaran matematika'}, {id: 'K-12', soal: 'Saya sulit memahami pelajaran berbahasa asing'}, {id: 'K-13', soal: 'Saya sulit menulis / menyusun karya tulis'}, {id: 'K-14', soal: 'Saya tidak suka membaca buku pelajaran'}, {id: 'K-15', soal: 'Nilai saya cenderung menurun'}, {id: 'K-16', soal: 'Saya kesulitan menghadapi ulangan / ujian'}, {id: 'K-17', soal: 'Saya tidak punya teman belajar'}, {id: 'K-18', soal: 'Saya sulit membagi waktu belajar dan bermain'}, {id: 'K-19', soal: 'Saya kurang termotivasi untuk belajar'}, {id: 'K-20', soal: 'Saya merasa tertinggal materi pelajaran'}
  ] },
];

export function DaftarCekMasalah({ siswa, onSubmit }: { siswa: Siswa; onSubmit: (hasil: string, detailSkor: string) => void; }) {
  const [jawaban, setJawaban] = useState<Record<string, 'ya' | 'tidak'>>({});
  const [activeKategori, setActiveKategori] = useState(DCM_DATA[0].code);
  const [showResult, setShowResult] = useState(false);
  const [detailSkor, setDetailSkor] = useState('');
  const identitas = DB.getIdentitas();

  const handleJawab = (id: string, value: 'ya' | 'tidak') => {
    setJawaban(prev => ({ ...prev, [id]: value }));
  };

  const hitungHasil = () => {
    const totalPertanyaan = DCM_DATA.reduce((acc, cat) => acc + cat.questions.length, 0);
    if (Object.keys(jawaban).length < totalPertanyaan) {
      alert('Harap menjawab semua pertanyaan!');
      return;
    }

    const hasilPerKategori = DCM_DATA.map(cat => {
      const skorYa = cat.questions.filter(q => jawaban[q.id] === 'ya').length;
      return { kategori: cat.name, skorYa, skorTidak: 20 - skorYa };
    });

    const detailStr = hasilPerKategori.map(h => `${h.kategori}: Ya(${h.skorYa}) Tidak(${h.skorTidak})`).join('\n');
    setDetailSkor(detailStr);
    setShowResult(true);
    onSubmit(JSON.stringify(hasilPerKategori), detailStr);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      const kopSuratHtml = identitas.kopSuratUrl 
        ? `<div style="text-align: center; margin-bottom: 20px;"><img src="${identitas.kopSuratUrl}" style="max-width: 100%; height: auto; max-height: 120px;" /></div>`
        : `<div style="text-align: center; margin-bottom: 20px;">
            <h1 style="font-size: 18px; margin: 0; text-transform: uppercase;">${identitas.namaSekolah}</h1>
            <p style="font-size: 11px; margin: 5px 0 0 0;">${identitas.alamat}</p>
            <hr style="border: 2px solid #000; margin: 10px 0;">
          </div>`;

      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <body>
          ${kopSuratHtml}
          <h2>HASIL DAFTAR CEK MASALAH - ${siswa.namaSiswa}</h2>
          <pre style="white-space: pre-wrap;">${detailSkor}</pre>
        </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  if (showResult) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-emerald-800">Asesmen Selesai!</h3>
        <pre className="text-sm bg-white p-4 rounded-lg">{detailSkor}</pre>
        <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg">
          <Printer className="w-4 h-4" /> Cetak Laporan
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 mb-4">
        {DCM_DATA.map(cat => (
          <button
            key={cat.code}
            onClick={() => setActiveKategori(cat.code)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
              activeKategori === cat.code ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            )}
          >
            {cat.code}. {cat.name}
          </button>
        ))}
      </div>

      {DCM_DATA.filter(c => c.code === activeKategori).map(cat => (
        <div key={cat.code} className="space-y-3">
          <h3 className="font-semibold text-lg text-gray-800 mb-4">{cat.code}. {cat.name}</h3>
          {cat.questions.map((soal, i) => (
            <div key={soal.id} className="p-4 bg-white border border-gray-200 rounded-lg flex items-center justify-between">
              <span className="text-sm">{i + 1}. {soal.soal}</span>
              <div className="flex gap-2">
                <button onClick={() => handleJawab(soal.id, 'ya')} className={cn("px-4 py-1 rounded-full text-sm", jawaban[soal.id] === 'ya' ? "bg-emerald-500 text-white" : "bg-gray-100")}>Ya</button>
                <button onClick={() => handleJawab(soal.id, 'tidak')} className={cn("px-4 py-1 rounded-full text-sm", jawaban[soal.id] === 'tidak' ? "bg-red-500 text-white" : "bg-gray-100")}>Tidak</button>
              </div>
            </div>
          ))}
        </div>
      ))}

      {activeKategori === 'K' && (
        <button 
          onClick={hitungHasil} 
          className="w-full py-4 bg-emerald-600 text-white rounded-lg mt-6 font-bold text-lg hover:bg-emerald-700 shadow-lg transition-all"
        >
          Kirim Jawaban Asesmen
        </button>
      )}
    </div>
  );
}

// ============================================
// TES GAYA BELAJAR (VAK)
// ============================================

export const PERTANYAAN_GAYA_BELAJAR = [
  {id: 1, soal: 'Ketika belajar materi baru, saya lebih mudah memahami dengan cara…', A: 'Melihat gambar, diagram, atau video', B: 'Mendengarkan penjelasan guru', C: 'Mempraktikkan langsung'},
  {id: 2, soal: 'Saat mengingat sebuah informasi, saya cenderung…', A: 'Membayangkan tulisan/gambarnya', B: 'Mengingat suara atau ucapannya', C: 'Mengingat gerakan/pengalamannya'},
  {id: 3, soal: 'Saat guru menjelaskan, saya paling fokus jika…', A: 'Ada slide / tulisan di papan', B: 'Penjelasan suaranya jelas', C: 'Disertai contoh praktik'},
  {id: 4, soal: 'Cara saya menghafal pelajaran adalah…', A: 'Membaca berulang-ulang', B: 'Mengucapkan dengan keras', C: 'Menulis atau memperagakan'},
  {id: 5, soal: 'Ketika di kelas, saya lebih suka…', A: 'Memperhatikan papan tulis', B: 'Mendengarkan diskusi', C: 'Ikut aktif bergerak/praktik'},
  {id: 6, soal: 'Saat membaca buku, saya…', A: 'Membayangkan isinya seperti gambar', B: 'Membaca dalam hati seolah mendengar', C: 'Mudah bosan jika hanya duduk diam'},
  {id: 7, soal: 'Kalau diberi petunjuk arah, saya lebih paham jika…', A: 'Diberi peta atau tulisan', B: 'Dijelaskan secara lisan', C: 'Diajak berjalan langsung'},
  {id: 8, soal: 'Saat bosan dalam pelajaran, saya biasanya…', A: 'Menggambar atau mencoret-coret buku', B: 'Berbicara/berbisik dengan teman', C: 'Menggerakkan tangan atau kaki'},
  {id: 9, soal: 'Saya lebih mudah mengingat orang dari…', A: 'Wajahnya', B: 'Suaranya', C: 'Cara bersalaman/berjalannya'},
  {id: 10, soal: 'Ketika belajar di rumah, saya suka…', A: 'Membuat catatan berwarna/peta konsep', B: 'Membaca dengan suara keras', C: 'Belajar sambil berjalan/bergerak'},
  {id: 11, soal: 'Saat mengerjakan tugas, saya…', A: 'Suka melihat contoh visual dahulu', B: 'Suka mendengar penjelasan dahulu', C: 'Suka langsung mencoba mengerjakan'},
  {id: 12, soal: 'Hal yang paling mengganggu konsentrasi saya adalah…', A: 'Ruangan berantakan/tidak rapi', B: 'Suara berisik', C: 'Harus duduk diam terlalu lama'},
  {id: 13, soal: 'Saya lebih mudah memahami soal cerita jika…', A: 'Dibuat gambar/skema', B: 'Dibacakan oleh orang lain', C: 'Diperagakan langsung'},
  {id: 14, soal: 'Saat presentasi, saya suka…', A: 'Menggunakan banyak gambar/slide', B: 'Berbicara dengan jelas dan ekspresif', C: 'Bergerak/berinteraksi dengan audiens'},
  {id: 15, soal: 'Cara saya beristirahat yang menyenangkan adalah…', A: 'Menonton film/membaca', B: 'Mendengar musik', C: 'Olahraga/jalan-jalan'},
  {id: 16, soal: 'Ketika menerima pelajaran baru, saya ingin…', A: 'Melihat contohnya', B: 'Mendengar penjelasannya', C: 'Mencoba sendiri'},
  {id: 17, soal: 'Saya merasa nyaman belajar di tempat…', A: 'Rapi dan terang', B: 'Tenang/ada musik lembut', C: 'Bebas bergerak'},
  {id: 18, soal: 'Saat berbicara, saya sering…', A: 'Menggunakan istilah "lihat", "tampak"', B: 'Menggunakan istilah "dengar", "bunyi"', C: 'Menggunakan istilah "rasakan", "coba"'},
  {id: 19, soal: 'Saya paling cepat lelah jika harus…', A: 'Membaca terlalu lama', B: 'Mendengarkan ceramah panjang', C: 'Duduk diam tanpa aktivitas'},
  {id: 20, soal: 'Saat menghadapi masalah, saya cenderung…', A: 'Membuat daftar/diagram', B: 'Membicarakannya dengan orang lain', C: 'Langsung mencoba menyelesaikannya'},
  {id: 21, soal: 'Saya lebih mudah mengikuti instruksi jika…', A: 'Ditulis langkah-langkahnya', B: 'Diucapkan dengan jelas', C: 'Diperagakan caranya'},
  {id: 22, soal: 'Saat menonton film, saya paling memperhatikan…', A: 'Visual/adegan dan warna', B: 'Dialog dan musik', C: 'Aksi dan gerakan tokoh'},
  {id: 23, soal: 'Saya mengingat nomor telepon dengan cara…', A: 'Membayangkan angkanya', B: 'Mengucapkannya berulang', C: 'Menuliskannya/menekan tombol'},
  {id: 24, soal: 'Saat ulangan, saya lebih mudah jika soalnya…', A: 'Disertai gambar/tabel', B: 'Dibacakan', C: 'Berbentuk praktik'},
  {id: 25, soal: 'Saya senang pelajaran yang…', A: 'Banyak ilustrasi/visual', B: 'Banyak diskusi/cerita', C: 'Banyak praktik/eksperimen'},
  {id: 26, soal: 'Ketika sedang berpikir, saya biasanya…', A: 'Memandang ke atas/jauh', B: 'Berbicara sendiri pelan', C: 'Memutar pena/menggerakkan tangan'},
  {id: 27, soal: 'Saya lebih mudah belajar bahasa asing dengan…', A: 'Membaca tulisan/teks', B: 'Mendengar percakapan', C: 'Langsung mempraktikkan berbicara'},
  {id: 28, soal: 'Saat mengikuti pelatihan, saya senang jika…', A: 'Diberi modul bergambar', B: 'Diberi penjelasan lisan', C: 'Diberi simulasi/praktik'},
  {id: 29, soal: 'Hobi yang paling saya sukai adalah…', A: 'Menggambar/menonton/membaca', B: 'Menyanyi/mendengar musik/bercerita', C: 'Olahraga/menari/berkarya tangan'},
  {id: 30, soal: 'Jika diminta menjelaskan sesuatu, saya akan…', A: 'Menggambarkan/menuliskannya', B: 'Menjelaskan secara lisan', C: 'Menunjukkan dengan gerakan/praktik'}
];

export function TesGayaBelajar({ siswa, onSubmit }: { siswa: Siswa; onSubmit: (hasil: string, detailSkor: string) => void; }) {
  const [jawaban, setJawaban] = useState<Record<number, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [detailSkor, setDetailSkor] = useState('');
  const [dominan, setDominan] = useState('');

  const handleJawab = (id: number, val: string) => setJawaban(prev => ({ ...prev, [id]: val }));

  const hitungHasil = () => {
    if (Object.keys(jawaban).length < PERTANYAAN_GAYA_BELAJAR.length) {
      alert('Jawab semua pertanyaan!');
      return;
    }

    let a = 0, b = 0, c = 0;
    Object.values(jawaban).forEach(v => {
      if (v === 'A') a++;
      else if (v === 'B') b++;
      else if (v === 'C') c++;
    });

    const total = PERTANYAAN_GAYA_BELAJAR.length;
    const hasilStr = `Visual: ${Math.round((a/total)*100)}%, Auditori: ${Math.round((b/total)*100)}%, Kinestetik: ${Math.round((c/total)*100)}%`;
    const dom = a > b && a > c ? 'Visual' : b > a && b > c ? 'Auditori' : 'Kinestetik';
    
    setDominan(dom);
    setDetailSkor(hasilStr);
    setShowResult(true);
    onSubmit(dom, hasilStr);
  };

  if (showResult) {
    return (
      <div className="bg-emerald-50 p-6 rounded-xl">
        <h3 className="font-bold text-emerald-800">Hasil: Gaya Belajar {dominan}</h3>
        <p className="text-sm mt-2">{detailSkor}</p>
        <button onClick={() => {setShowResult(false); setJawaban({})}} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg">Ulangi Tes</button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {PERTANYAAN_GAYA_BELAJAR.map((q, i) => (
        <div key={q.id} className="p-4 bg-white border rounded-lg">
          <p className="mb-3 font-medium">{i + 1}. {q.soal}</p>
          <div className="flex gap-2">
            {['A', 'B', 'C'].map(opt => (
              <button 
                key={opt}
                onClick={() => handleJawab(q.id, opt)}
                className={cn("px-4 py-2 rounded-lg text-sm", jawaban[q.id] === opt ? "bg-blue-600 text-white" : "bg-gray-100")}
              >
                {opt}. {q[opt as keyof typeof q]}
              </button>
            ))}
          </div>
        </div>
      ))}
      <button onClick={hitungHasil} className="w-full py-3 bg-blue-600 text-white rounded-lg mt-4 font-semibold">Selesai</button>
    </div>
  );
}

// ============================================
// TES MINAT BAKAT (RIASEC)
// ============================================

export const RIASEC_DATA = [
  { 
    code: 'R', name: 'Realistic (Praktis/Teknis)', 
    questions: ['Saya senang memperbaiki barang', 'Saya suka kegiatan di luar ruangan', 'Saya suka bekerja dengan alat/mesin', 'Saya tertarik pada olahraga atau pertukangan'] 
  },
  { 
    code: 'I', name: 'Investigative (Penelitian)', 
    questions: ['Saya suka memecahkan teka-teki ilmiah', 'Saya senang melakukan eksperimen', 'Saya suka membaca buku sains', 'Saya gemar menganalisis data'] 
  },
  { 
    code: 'A', name: 'Artistic (Seni/Kreatif)', 
    questions: ['Saya suka menggambar atau melukis', 'Saya senang menulis cerita atau puisi', 'Saya suka bermain musik atau bernyanyi', 'Saya kreatif dan suka berimajinasi'] 
  },
  { 
    code: 'S', name: 'Social (Sosial/Membantu)', 
    questions: ['Saya senang membantu orang lain', 'Saya suka mengajar atau membimbing teman', 'Saya nyaman berbicara dengan banyak orang', 'Saya senang bekerja dalam tim'] 
  },
  { 
    code: 'E', name: 'Enterprising (Kepemimpinan/Bisnis)', 
    questions: ['Saya suka memimpin dalam kelompok', 'Saya berani mengambil keputusan', 'Saya suka berdagang/berwirausaha', 'Saya senang meyakinkan orang lain'] 
  },
  { 
    code: 'C', name: 'Conventional (Administratif/Teratur)', 
    questions: ['Saya suka pekerjaan rapi dan teratur', 'Saya senang mencatat dan mengarsip', 'Saya teliti dengan angka', 'Saya suka mengikuti aturan dan prosedur'] 
  },
];

export function TesMinatBakat({ siswa, onSubmit }: { siswa: Siswa; onSubmit: (hasil: string, detailSkor: string) => void; }) {
  const [jawaban, setJawaban] = useState<Record<string, boolean>>({});
  const [showResult, setShowResult] = useState(false);
  const [hasil, setHasil] = useState('');
  const [detailSkor, setDetailSkor] = useState('');

  const handleToggle = (id: string) => {
    setJawaban(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const hitungHasil = () => {
    const hasilPerKategori = RIASEC_DATA.map(cat => {
      const skor = cat.questions.filter((_, i) => jawaban[`${cat.code}-${i}`]).length;
      return { kategori: cat.name, skor };
    });

    const maxKategori = hasilPerKategori.reduce((prev, current) => (prev.skor > current.skor) ? prev : current);
    
    const detailStr = hasilPerKategori.map(h => `${h.kategori}: ${h.skor} poin`).join('\n');
    
    setHasil(maxKategori.kategori);
    setDetailSkor(detailStr);
    setShowResult(true);
    onSubmit(maxKategori.kategori, detailStr);
  };

  if (showResult) {
    return (
      <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-purple-800">Hasil Tes Minat Bakat (RIASEC)!</h3>
        <p>Tipe Minat Utama Anda: <strong>{hasil}</strong></p>
        <pre className="text-sm bg-white p-4 rounded-lg">{detailSkor}</pre>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-700">
          <strong>Petunjuk:</strong> Centang pernyataan yang sesuai dengan diri Anda.
        </p>
      </div>

      {RIASEC_DATA.map(cat => (
        <div key={cat.code} className="bg-white border border-gray-200 rounded-lg p-4">
          <h3 className="font-semibold text-gray-800 mb-3 text-lg border-b pb-2">{cat.name}</h3>
          <div className="space-y-2">
            {cat.questions.map((q, i) => (
              <label key={i} className="flex items-center gap-3 cursor-pointer p-2 hover:bg-gray-50 rounded">
                <input 
                  type="checkbox" 
                  checked={!!jawaban[`${cat.code}-${i}`]}
                  onChange={() => handleToggle(`${cat.code}-${i}`)}
                  className="w-5 h-5 accent-blue-600"
                />
                <span className="text-sm text-gray-700">{q}</span>
              </label>
            ))}
          </div>
        </div>
      ))}

      <button onClick={hitungHasil} className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">Selesai</button>
    </div>
  );
}
