/** 
 * LAYANAN BK SATU DATA - BACKEND GOOGLE APPS SCRIPT
 * Sekolah: SMP NEGERI 4 FAKFAK
 * 
 * Petunjuk:
 * 1. Buka Google Spreadsheet Database Anda.
 * 2. Klik Ekstensi > Apps Script.
 * 3. Hapus semua kode bawaan dan tempel kode ini.
 * 4. Simpan, lalu jalankan fungsi 'setup'.
 * 5. Deploy sebagai Aplikasi Web (Access: Anyone).
 */

const SHEET_MAP = {
  "Identitas": ["Key", "Value"],
  "Siswa": ["id", "nisn", "namaSiswa", "kelas", "jk", "agama", "orangTua", "alamat", "noHp", "createdAt"],
  "GuruBK": ["id", "nip", "nama", "jk", "jabatan", "noHp", "email", "createdAt"],
  "Kelas": ["id", "namaKelas", "tingkat", "waliKelas", "createdAt"],
  "Layanan_BK": ["id", "tanggal", "jenisLayanan", "nisn", "namaSiswa", "kelas", "topik", "konselor", "uraian", "hasil", "createdAt"],
  "Asesmen": ["id", "tanggal", "nisn", "namaSiswa", "kelas", "jenisAsesmen", "hasil", "detailSkor", "createdAt"],
  "Surat": ["id", "nomorSurat", "tanggal", "jenisSurat", "nisn", "namaSiswa", "kelas", "detail", "createdAt"],
  "Jadwal": ["id", "tanggal", "waktu", "nisn", "namaSiswa", "kelas", "namaGuru", "tipeKonseling", "statusKehadiran", "createdAt"],
  "BukuKasus": ["id", "tanggal", "nisn", "namaSiswa", "kelas", "jenisKasus", "status", "deskripsiKasus", "tindakLanjut", "createdAt"],
  "HomeVisit": ["id", "tanggalKunjungan", "nisn", "namaSiswa", "kelas", "petugas", "tujuanKunjungan", "alamat", "temuan", "rekomendasi", "createdAt"]
};

// Fungsi setup untuk membuat semua sheet secara otomatis
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  for (const [name, headers] of Object.entries(SHEET_MAP)) {
    let sheet = ss.getSheetByName(name);
    if (!sheet) {
      sheet = ss.insertSheet(name);
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#4F46E5").setFontColor("#FFFFFF");
    }
  }
}

// Handler utama untuk request dari Frontend
function doPost(e) {
  try {
    const params = JSON.parse(e.postData.contents);
    const { action, sheetName, data } = params;
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
    
    if (action === 'save') {
      const headers = SHEET_MAP[sheetName];
      const row = headers.map(h => data[h] || '');
      sheet.appendRow(row);
      return ContentService.createTextOutput(JSON.stringify({ status: 'success' })).setMimeType(ContentService.MimeType.JSON);
    }
    
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: 'Action tidak dikenal' })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: err.toString() })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  const action = e.parameter.action;
  const sheetName = e.parameter.sheetName;
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  
  if (action === 'readAll') {
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    const json = data.slice(1).map(row => {
      let obj = {};
      headers.forEach((h, i) => obj[h] = row[i]);
      return obj;
    });
    return ContentService.createTextOutput(JSON.stringify(json)).setMimeType(ContentService.MimeType.JSON);
  }
}
