import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { IdentitasSekolah } from '../types';

// Helper: Format tanggal
const formatDate = (dateStr: string): string => {
  if (!dateStr) return '-';
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch {
    return dateStr;
  }
};

// Helper: Create PDF document with header
const createPDF = (title: string, identitas: IdentitasSekolah, orientation: 'landscape' | 'portrait' = 'landscape'): { doc: jsPDF; startY: number } => {
  const doc = new jsPDF(orientation);
  const pageWidth = doc.internal.pageSize.getWidth();
  let currentY = 10;

  // Add kop surat or default header
  // Add kop surat or default header
  if (identitas.kopSuratUrl) {
    try {
      // Extract format from base64 (e.g., data:image/png;base64,...)
      const format = identitas.kopSuratUrl.split(';')[0].split('/')[1].toUpperCase();
      doc.addImage(identitas.kopSuratUrl, format as any, 10, 5, pageWidth - 20, 30);
      currentY = 40;
    } catch (e) {
      console.error('Kop surat error:', e);
      // Fallback to default header
      currentY = addDefaultHeader(doc, identitas);
    }
  } else {
    currentY = addDefaultHeader(doc, identitas);
  }

  // Add title
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text(title, pageWidth / 2, currentY, { align: 'center' });
  currentY += 6;

  // Add date
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  const today = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  doc.text(`Dicetak pada: ${today}`, pageWidth - 15, currentY, { align: 'right' });
  currentY += 8;

  return { doc, startY: currentY };
};

// Helper: Add default header (without kop surat)
const addDefaultHeader = (doc: jsPDF, identitas: IdentitasSekolah): number => {
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 12;

  // Add logo if exists
  if (identitas.logoUrl) {
    try {
      // Extract format from base64
      const format = identitas.logoUrl.split(';')[0].split('/')[1].toUpperCase();
      doc.addImage(identitas.logoUrl, format as any, 15, 8, 20, 20);
    } catch (e) {
      console.error('Logo error:', e);
      // Continue without logo
    }
  }

  // School name
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text(identitas.namaSekolah.toUpperCase(), pageWidth / 2, y + 3, { align: 'center' });
  y += 7;

  // Address and contact
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text(identitas.alamat, pageWidth / 2, y, { align: 'center' });
  y += 4;
  doc.text(`Telp: ${identitas.telepon} | Email: ${identitas.email}`, pageWidth / 2, y, { align: 'center' });
  y += 5;

  // Line
  doc.setDrawColor(0, 0, 0);
  doc.setLineWidth(0.5);
  doc.line(15, y, pageWidth - 15, y);
  y += 5;

  return y;
};

// Helper: Buka PDF di tab baru menggunakan Blob URL dan paksa cetak jika browser mendukung
const openPdfInNewWindow = (doc: jsPDF, filename: string) => {
  // Untuk beberapa browser, kita bisa mencoba memicu print dialog otomatis
  // Namun, ini tidak didukung 100% di semua browser demi keamanan.
  // Cara paling stabil adalah membuka di preview window.
  
  const blob = doc.output('blob');
  const url = URL.createObjectURL(blob);
  
  const newWindow = window.open(url, '_blank');
  
  if (!newWindow) {
    alert("Popup diblokir! Mohon izinkan popup untuk situs ini agar bisa melihat preview PDF.");
    doc.save(filename);
  }
};

// ============================================
// EXPORT TO PDF FUNCTIONS
// ============================================

export const exportSiswaToPDF = (data: any[], identitas: IdentitasSekolah) => {
  try {
    const { doc, startY } = createPDF('LAPORAN DATA SISWA', identitas);
    autoTable(doc, {
      startY: startY,
      head: [['No', 'NISN', 'Nama Siswa', 'Kelas', 'JK', 'Agama', 'Orang Tua', 'No HP']],
      body: data.map((s, i) => [i + 1, s.nisn, s.namaSiswa, s.kelas, s.jk === 'L' ? 'Laki-laki' : 'Perempuan', s.agama, s.orangTua, s.noHp]),
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [59, 130, 246] },
      margin: { left: 15, right: 15 },
    });

    openPdfInNewWindow(doc, `Laporan_Data_Siswa_${new Date().toISOString().split('T')[0]}.pdf`);
  } catch (error) {
    console.error('Error:', error);
    alert('Gagal export PDF: ' + (error instanceof Error ? error.message : String(error)));
  }
};

export const exportGuruToPDF = (data: any[], identitas: IdentitasSekolah) => {
  try {
    const { doc, startY } = createPDF('LAPORAN DATA GURU BK', identitas);

    autoTable(doc, {
      startY: startY,
      head: [['No', 'NIP', 'Nama', 'JK', 'Jabatan', 'No HP', 'Email']],
      body: data.map((g, i) => [i + 1, g.nip, g.nama, g.jk === 'L' ? 'Laki-laki' : 'Perempuan', g.jabatan, g.noHp, g.email]),
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [16, 185, 129] },
      margin: { left: 15, right: 15 },
    });

    openPdfInNewWindow(doc, `Laporan_Data_Guru_BK_${new Date().toISOString().split('T')[0]}.pdf`);
  } catch (error) {
    console.error('Error exporting Guru PDF:', error);
    alert('Gagal export PDF. Silakan coba lagi.');
  }
};

export const exportKelasToPDF = (data: any[], identitas: IdentitasSekolah) => {
  try {
    const { doc, startY } = createPDF('LAPORAN DATA KELAS', identitas);

    autoTable(doc, {
      startY: startY,
      head: [['No', 'Nama Kelas', 'Tingkat', 'Wali Kelas']],
      body: data.map((k, i) => [i + 1, k.namaKelas, k.tingkat, k.waliKelas]),
      styles: { fontSize: 9, cellPadding: 2 },
      headStyles: { fillColor: [139, 92, 246] },
      margin: { left: 15, right: 15 },
    });

    openPdfInNewWindow(doc, `Laporan_Data_Kelas_${new Date().toISOString().split('T')[0]}.pdf`);
  } catch (error) {
    console.error('Error exporting Kelas PDF:', error);
    alert('Gagal export PDF. Silakan coba lagi.');
  }
};

export const exportLayananToPDF = (data: any[], identitas: IdentitasSekolah) => {
  try {
    const { doc, startY } = createPDF('LAPORAN LAYANAN BIMBINGAN & KONSELING', identitas);

    autoTable(doc, {
      startY: startY,
      head: [['No', 'Tanggal', 'Jenis Layanan', 'Nama Siswa', 'Kelas', 'Topik', 'Konselor']],
      body: data.map((l, i) => [i + 1, formatDate(l.tanggal), l.jenisLayanan, l.namaSiswa, l.kelas, l.topik || '-', l.konselor || '-']),
      styles: { fontSize: 7, cellPadding: 2 },
      headStyles: { fillColor: [236, 72, 153] },
      margin: { left: 15, right: 15 },
    });

    openPdfInNewWindow(doc, `Laporan_Layanan_BK_${new Date().toISOString().split('T')[0]}.pdf`);
  } catch (error) {
    console.error('Error exporting Layanan PDF:', error);
    alert('Gagal export PDF. Silakan coba lagi.');
  }
};

export const exportAsesmenToPDF = (data: any[], identitas: IdentitasSekolah) => {
  try {
    const { doc, startY } = createPDF('LAPORAN ASESMEN SISWA', identitas);

    autoTable(doc, {
      startY: startY,
      head: [['No', 'Tanggal', 'Nama Siswa', 'Kelas', 'Jenis Asesmen', 'Hasil']],
      body: data.map((a, i) => [i + 1, formatDate(a.tanggal), a.namaSiswa, a.kelas, a.jenisAsesmen, a.hasil.substring(0, 50) + (a.hasil.length > 50 ? '...' : '')]),
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [99, 102, 241] },
      margin: { left: 15, right: 15 },
    });

    openPdfInNewWindow(doc, `Laporan_Asesmen_Siswa_${new Date().toISOString().split('T')[0]}.pdf`);
  } catch (error) {
    console.error('Error exporting Asesmen PDF:', error);
    alert('Gagal export PDF. Silakan coba lagi.');
  }
};

export const exportSuratToPDF = (data: any[], identitas: IdentitasSekolah) => {
  try {
    const { doc, startY } = createPDF('LAPORAN SURAT BIMBINGAN & KONSELING', identitas);

    autoTable(doc, {
      startY: startY,
      head: [['No', 'Nomor Surat', 'Tanggal', 'Jenis Surat', 'Nama Siswa', 'Kelas']],
      body: data.map((s, i) => [i + 1, s.nomorSurat, formatDate(s.tanggal), s.jenisSurat, s.namaSiswa, s.kelas]),
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [34, 197, 94] },
      margin: { left: 15, right: 15 },
    });

    openPdfInNewWindow(doc, `Laporan_Surat_BK_${new Date().toISOString().split('T')[0]}.pdf`);
  } catch (error) {
    console.error('Error exporting Surat PDF:', error);
    alert('Gagal export PDF. Silakan coba lagi.');
  }
};

export const exportJadwalToPDF = (data: any[], identitas: IdentitasSekolah) => {
  try {
    const { doc, startY } = createPDF('LAPORAN JADWAL KONSELING', identitas);

    autoTable(doc, {
      startY: startY,
      head: [['No', 'Tanggal', 'Waktu', 'Nama Siswa', 'Kelas', 'Guru BK', 'Status']],
      body: data.map((j, i) => [i + 1, formatDate(j.tanggal), j.waktu, j.namaSiswa, j.kelas, j.namaGuru, j.statusKehadiran]),
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [245, 158, 11] },
      margin: { left: 15, right: 15 },
    });

    openPdfInNewWindow(doc, `Laporan_Jadwal_Konseling_${new Date().toISOString().split('T')[0]}.pdf`);
  } catch (error) {
    console.error('Error exporting Jadwal PDF:', error);
    alert('Gagal export PDF. Silakan coba lagi.');
  }
};

export const exportKasusToPDF = (data: any[], identitas: IdentitasSekolah) => {
  try {
    const { doc, startY } = createPDF('LAPORAN BUKU KASUS', identitas);

    autoTable(doc, {
      startY: startY,
      head: [['No', 'Tanggal', 'Nama Siswa', 'Kelas', 'Jenis Kasus', 'Status', 'Deskripsi']],
      body: data.map((k, i) => [i + 1, formatDate(k.tanggal), k.namaSiswa, k.kelas, k.jenisKasus, k.status, k.deskripsiKasus.substring(0, 40) + (k.deskripsiKasus.length > 40 ? '...' : '')]),
      styles: { fontSize: 7, cellPadding: 2 },
      headStyles: { fillColor: [239, 68, 68] },
      margin: { left: 15, right: 15 },
    });

    openPdfInNewWindow(doc, `Laporan_Buku_Kasus_${new Date().toISOString().split('T')[0]}.pdf`);
  } catch (error) {
    console.error('Error exporting Kasus PDF:', error);
    alert('Gagal export PDF. Silakan coba lagi.');
  }
};

export const exportHomeVisitToPDF = (data: any[], identitas: IdentitasSekolah) => {
  try {
    const { doc, startY } = createPDF('LAPORAN HOME VISIT', identitas);

    autoTable(doc, {
      startY: startY,
      head: [['No', 'Tanggal', 'Nama Siswa', 'Kelas', 'Petugas', 'Tujuan']],
      body: data.map((h, i) => [i + 1, formatDate(h.tanggalKunjungan), h.namaSiswa, h.kelas, h.petugas, h.tujuanKunjungan.substring(0, 40) + (h.tujuanKunjungan.length > 40 ? '...' : '')]),
      styles: { fontSize: 7, cellPadding: 2 },
      headStyles: { fillColor: [168, 85, 247] },
      margin: { left: 15, right: 15 },
    });

    openPdfInNewWindow(doc, `Laporan_Home_Visit_${new Date().toISOString().split('T')[0]}.pdf`);
  } catch (error) {
    console.error('Error exporting HomeVisit PDF:', error);
    alert('Gagal export PDF. Silakan coba lagi.');
  }
};

export const exportDashboardSummaryToPDF = (stats: any, identitas: IdentitasSekolah) => {
  try {
    const { doc, startY } = createPDF('RINGKASAN DASHBOARD BIMBINGAN & KONSELING', identitas);

    autoTable(doc, {
      startY: startY,
      head: [['Kategori', 'Jumlah']],
      body: [
        ['Total Siswa', String(stats.totalSiswa)],
        ['Total Guru BK', String(stats.totalGuru)],
        ['Total Layanan BK', String(stats.totalLayanan)],
        ['Total Kasus', String(stats.totalKasus)],
        ['Kasus Selesai', String(stats.kasusSelesai)],
        ['Kasus Dalam Proses', String(stats.kasusProses)],
        ['Kasus Dirujuk', String(stats.kasusRujuk)],
        ['Total Jadwal', String(stats.totalJadwal)],
      ],
      styles: { fontSize: 10, cellPadding: 3 },
      headStyles: { fillColor: [59, 130, 246] },
      margin: { left: 15, right: 15 },
    });

    openPdfInNewWindow(doc, `Dashboard_Summary_${new Date().toISOString().split('T')[0]}.pdf`);
  } catch (error) {
    console.error('Error exporting Dashboard PDF:', error);
    alert('Gagal export PDF. Silakan coba lagi.');
  }
};

// ============================================
// EXPORT TO EXCEL FUNCTIONS
// ============================================

const createStyledWorkbook = (
  sheetsData: Array<{ name: string; data: any[]; headers: string[] }>,
  filename: string,
  identitas?: IdentitasSekolah
) => {
  try {
    const wb = XLSX.utils.book_new();
    
    // Add cover sheet if identitas provided
    if (identitas) {
      const coverData = [
        [identitas.namaSekolah],
        [identitas.alamat],
        [`Telp: ${identitas.telepon} | Email: ${identitas.email}`],
        [''],
        ['LAPORAN DATA BIMBINGAN & KONSELING'],
        [`Dicetak: ${new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`],
        [''],
        ['Kepala Sekolah', '', '', '', `${identitas.tempatTandaTangan}, ${new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`],
        ['', '', '', '', ''],
        [identitas.kepalaSekolah, '', '', '', ''],
        [`NIP. ${identitas.nipKepalaSekolah}`, '', '', '', ''],
      ];
      const coverWs = XLSX.utils.aoa_to_sheet(coverData);
      coverWs['!cols'] = [{ wch: 30 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 30 }];
      XLSX.utils.book_append_sheet(wb, coverWs, 'Cover');
    }
    
    // Add data sheets
    sheetsData.forEach(({ name, data, headers }) => {
      if (data.length === 0) {
        const emptyData = [headers, ...Array(5).fill(headers.map(() => ''))];
        const ws = XLSX.utils.aoa_to_sheet(emptyData);
        ws['!cols'] = headers.map(() => ({ wch: 15 }));
        XLSX.utils.book_append_sheet(wb, ws, name);
      } else {
        const ws = XLSX.utils.json_to_sheet(data, { header: headers });
        const colWidths = headers.map((h, i) => {
          const maxLength = Math.max(
            h.length,
            ...data.map(row => String(Object.values(row)[i] || '').length)
          );
          return { wch: Math.min(maxLength + 2, 40) };
        });
        ws['!cols'] = colWidths;
        XLSX.utils.book_append_sheet(wb, ws, name);
      }
    });
    
    const dateStr = new Date().toISOString().split('T')[0];
    XLSX.writeFile(wb, `${filename}_${dateStr}.xlsx`);
  } catch (error) {
    console.error('Error exporting Excel:', error);
    alert('Gagal export Excel. Silakan coba lagi.');
  }
};

export const exportSiswaToExcel = (data: any[], identitas?: IdentitasSekolah) => {
  const headers = ['No', 'NISN', 'Nama Siswa', 'Kelas', 'JK', 'Agama', 'Orang Tua', 'No HP'];
  const exportData = data.map((s, i) => ({
    'No': i + 1, 'NISN': s.nisn, 'Nama Siswa': s.namaSiswa, 'Kelas': s.kelas,
    'JK': s.jk === 'L' ? 'Laki-laki' : 'Perempuan', 'Agama': s.agama,
    'Orang Tua': s.orangTua, 'No HP': s.noHp
  }));
  createStyledWorkbook([{ name: 'Data Siswa', data: exportData, headers }], 'Data_Siswa', identitas);
};

export const exportGuruToExcel = (data: any[], identitas?: IdentitasSekolah) => {
  const headers = ['No', 'NIP', 'Nama', 'JK', 'Jabatan', 'No HP', 'Email'];
  const exportData = data.map((g, i) => ({
    'No': i + 1, 'NIP': g.nip, 'Nama': g.nama,
    'JK': g.jk === 'L' ? 'Laki-laki' : 'Perempuan', 'Jabatan': g.jabatan,
    'No HP': g.noHp, 'Email': g.email
  }));
  createStyledWorkbook([{ name: 'Data Guru BK', data: exportData, headers }], 'Data_Guru_BK', identitas);
};

export const exportKelasToExcel = (data: any[], identitas?: IdentitasSekolah) => {
  const headers = ['No', 'Nama Kelas', 'Tingkat', 'Wali Kelas'];
  const exportData = data.map((k, i) => ({
    'No': i + 1, 'Nama Kelas': k.namaKelas, 'Tingkat': k.tingkat, 'Wali Kelas': k.waliKelas
  }));
  createStyledWorkbook([{ name: 'Data Kelas', data: exportData, headers }], 'Data_Kelas', identitas);
};

export const exportLayananToExcel = (data: any[], identitas?: IdentitasSekolah) => {
  const headers = ['No', 'Tanggal', 'Jenis Layanan', 'Nama Siswa', 'Kelas', 'Topik', 'Konselor'];
  const exportData = data.map((l, i) => ({
    'No': i + 1, 'Tanggal': formatDate(l.tanggal), 'Jenis Layanan': l.jenisLayanan,
    'Nama Siswa': l.namaSiswa, 'Kelas': l.kelas, 'Topik': l.topik || '-',
    'Konselor': l.konselor || '-'
  }));
  createStyledWorkbook([{ name: 'Layanan BK', data: exportData, headers }], 'Layanan_BK', identitas);
};

export const exportAsesmenToExcel = (data: any[], identitas?: IdentitasSekolah) => {
  const headers = ['No', 'Tanggal', 'Nama Siswa', 'Kelas', 'Jenis Asesmen', 'Hasil'];
  const exportData = data.map((a, i) => ({
    'No': i + 1, 'Tanggal': formatDate(a.tanggal), 'Nama Siswa': a.namaSiswa,
    'Kelas': a.kelas, 'Jenis Asesmen': a.jenisAsesmen, 'Hasil': a.hasil
  }));
  createStyledWorkbook([{ name: 'Asesmen Siswa', data: exportData, headers }], 'Asesmen_Siswa', identitas);
};

export const exportSuratToExcel = (data: any[], identitas?: IdentitasSekolah) => {
  const headers = ['No', 'Nomor Surat', 'Tanggal', 'Jenis Surat', 'Nama Siswa', 'Kelas'];
  const exportData = data.map((s, i) => ({
    'No': i + 1, 'Nomor Surat': s.nomorSurat, 'Tanggal': formatDate(s.tanggal),
    'Jenis Surat': s.jenisSurat, 'Nama Siswa': s.namaSiswa, 'Kelas': s.kelas
  }));
  createStyledWorkbook([{ name: 'Surat BK', data: exportData, headers }], 'Surat_BK', identitas);
};

export const exportJadwalToExcel = (data: any[], identitas?: IdentitasSekolah) => {
  const headers = ['No', 'Tanggal', 'Waktu', 'Nama Siswa', 'Kelas', 'Guru BK', 'Status'];
  const exportData = data.map((j, i) => ({
    'No': i + 1, 'Tanggal': formatDate(j.tanggal), 'Waktu': j.waktu,
    'Nama Siswa': j.namaSiswa, 'Kelas': j.kelas, 'Guru BK': j.namaGuru,
    'Status': j.statusKehadiran
  }));
  createStyledWorkbook([{ name: 'Jadwal Konseling', data: exportData, headers }], 'Jadwal_Konseling', identitas);
};

export const exportKasusToExcel = (data: any[], identitas?: IdentitasSekolah) => {
  const headers = ['No', 'Tanggal', 'Nama Siswa', 'Kelas', 'Jenis Kasus', 'Status', 'Deskripsi'];
  const exportData = data.map((k, i) => ({
    'No': i + 1, 'Tanggal': formatDate(k.tanggal), 'Nama Siswa': k.namaSiswa,
    'Kelas': k.kelas, 'Jenis Kasus': k.jenisKasus, 'Status': k.status,
    'Deskripsi': k.deskripsiKasus
  }));
  createStyledWorkbook([{ name: 'Buku Kasus', data: exportData, headers }], 'Buku_Kasus', identitas);
};

export const exportHomeVisitToExcel = (data: any[], identitas?: IdentitasSekolah) => {
  const headers = ['No', 'Tanggal', 'Nama Siswa', 'Kelas', 'Petugas', 'Tujuan', 'Temuan'];
  const exportData = data.map((h, i) => ({
    'No': i + 1, 'Tanggal': formatDate(h.tanggalKunjungan), 'Nama Siswa': h.namaSiswa,
    'Kelas': h.kelas, 'Petugas': h.petugas, 'Tujuan': h.tujuanKunjungan, 'Temuan': h.temuan
  }));
  createStyledWorkbook([{ name: 'Home Visit', data: exportData, headers }], 'Home_Visit', identitas);
};
