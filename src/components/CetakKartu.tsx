import { useState, useRef } from 'react';
import { Printer } from 'lucide-react';
import { Siswa, IdentitasSekolah } from '../types';

interface CetakKartuProps {
  siswa: Siswa;
  identitas: IdentitasSekolah;
}

export default function CetakKartuSiswa({ siswa, identitas }: CetakKartuProps) {
  const kartuRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const printContent = kartuRef.current;
    if (!printContent) return;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Kartu Siswa - ${siswa.namaSiswa}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: Arial, sans-serif; display: flex; justify-content: center; padding: 20px; }
            .card {
              width: 3.5in;
              height: 2.25in;
              border: 2px solid #1e40af;
              border-radius: 8px;
              padding: 12px;
              background: linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%);
              position: relative;
              overflow: hidden;
            }
            .card::before {
              content: '';
              position: absolute;
              top: 0;
              right: 0;
              width: 60px;
              height: 60px;
              background: rgba(59, 130, 246, 0.1);
              border-radius: 0 0 0 100%;
            }
            .header { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
            .logo { width: 32px; height: 32px; background: #1e40af; border-radius: 6px; display: flex; align-items: center; justify-content: center; color: white; font-size: 14px; font-weight: bold; }
            .school-name { font-size: 11px; font-weight: bold; color: #1e40af; }
            .card-title { font-size: 9px; color: #64748b; }
            .photo { width: 50px; height: 60px; border: 1px solid #cbd5e1; border-radius: 4px; background: white; display: flex; align-items: center; justify-content: center; position: absolute; right: 12px; top: 12px; }
            .photo-placeholder { font-size: 20px; color: #94a3b8; }
            .info { font-size: 9px; color: #334155; }
            .info-row { display: flex; gap: 4px; margin-bottom: 2px; }
            .info-label { color: #64748b; min-width: 45px; }
            .info-value { font-weight: 500; }
            .barcode { position: absolute; bottom: 8px; right: 12px; font-family: monospace; font-size: 8px; color: #94a3b8; }
            .footer { position: absolute; bottom: 8px; left: 12px; font-size: 7px; color: #94a3b8; }
          </style>
        </head>
        <body>
          ${printContent.innerHTML}
        </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800">Cetak Kartu Siswa</h3>
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Printer className="w-4 h-4" />
          Cetak Kartu
        </button>
      </div>

      {/* Preview Kartu */}
      <div className="bg-gray-100 p-8 rounded-xl flex justify-center">
        <div ref={kartuRef}>
          <div className="card">
            <div className="header">
              <div className="logo">🏫</div>
              <div>
                <div className="school-name">{identitas.namaSekolah}</div>
                <div className="card-title">KARTU PELAJAR</div>
              </div>
            </div>
            
            <div className="photo">
              <span className="photo-placeholder">
                {siswa.jk === 'L' ? '👨' : '👩'}
              </span>
            </div>

            <div className="info">
              <div className="info-row">
                <span className="info-label">NISN</span>
                <span className="info-value">: {siswa.nisn}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Nama</span>
                <span className="info-value">: {siswa.namaSiswa}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Kelas</span>
                <span className="info-value">: {siswa.kelas}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Agama</span>
                <span className="info-value">: {siswa.agama}</span>
              </div>
            </div>

            <div className="barcode">{siswa.nisn}</div>
            <div className="footer">Jl. {identitas.alamat}</div>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-700">
        <p className="font-medium mb-1">💡 Tips Cetak:</p>
        <ul className="list-disc list-inside space-y-1 text-blue-600">
          <li>Ukuran kartu standar: 3.5 x 2.25 inch (Kartu ATM/ID Card)</li>
          <li>Gunakan kertas tebal (250-300 gsm) untuk hasil terbaik</li>
          <li>Pastikan printer dalam kondisi baik sebelum mencetak</li>
        </ul>
      </div>
    </div>
  );
}

// Komponen untuk cetak banyak kartu
interface CetakBanyakKartuProps {
  siswaList: Siswa[];
  identitas: IdentitasSekolah;
}

export function CetakBanyakKartu({ siswaList, identitas }: CetakBanyakKartuProps) {
  const [selectedSiswa, setSelectedSiswa] = useState<string[]>([]);
  const [printAll, setPrintAll] = useState(false);

  const handleSelectAll = () => {
    if (printAll) {
      setSelectedSiswa([]);
      setPrintAll(false);
    } else {
      setSelectedSiswa(siswaList.map(s => s.nisn));
      setPrintAll(true);
    }
  };

  const handleToggleSiswa = (nisn: string) => {
    if (selectedSiswa.includes(nisn)) {
      setSelectedSiswa(selectedSiswa.filter(n => n !== nisn));
    } else {
      setSelectedSiswa([...selectedSiswa, nisn]);
    }
  };

  const handlePrintAll = () => {
    const selected = siswaList.filter(s => selectedSiswa.includes(s.nisn));
    if (selected.length === 0) {
      alert('Pilih minimal satu siswa!');
      return;
    }

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      const cardsHtml = selected.map(siswa => `
        <div class="card">
          <div class="header">
            <div class="logo">🏫</div>
            <div>
              <div class="school-name">${identitas.namaSekolah}</div>
              <div class="card-title">KARTU PELAJAR</div>
            </div>
          </div>
          <div class="photo">
            <span class="photo-placeholder">${siswa.jk === 'L' ? '👨' : '👩'}</span>
          </div>
          <div class="info">
            <div class="info-row"><span class="info-label">NISN</span><span class="info-value">: ${siswa.nisn}</span></div>
            <div class="info-row"><span class="info-label">Nama</span><span class="info-value">: ${siswa.namaSiswa}</span></div>
            <div class="info-row"><span class="info-label">Kelas</span><span class="info-value">: ${siswa.kelas}</span></div>
            <div class="info-row"><span class="info-label">Agama</span><span class="info-value">: ${siswa.agama}</span></div>
          </div>
          <div class="barcode">${siswa.nisn}</div>
        </div>
      `).join('');

      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Cetak Kartu Siswa</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: Arial, sans-serif; padding: 20px; }
            .cards-container { display: flex; flex-wrap: wrap; gap: 20px; justify-content: center; }
            .card {
              width: 3.5in; height: 2.25in;
              border: 2px solid #1e40af; border-radius: 8px;
              padding: 12px; page-break-inside: avoid;
              background: linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%);
              position: relative; overflow: hidden;
            }
            .header { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
            .logo { width: 32px; height: 32px; background: #1e40af; border-radius: 6px; display: flex; align-items: center; justify-content: center; color: white; font-size: 14px; font-weight: bold; }
            .school-name { font-size: 11px; font-weight: bold; color: #1e40af; }
            .card-title { font-size: 9px; color: #64748b; }
            .photo { width: 50px; height: 60px; border: 1px solid #cbd5e1; border-radius: 4px; background: white; display: flex; align-items: center; justify-content: center; position: absolute; right: 12px; top: 12px; }
            .photo-placeholder { font-size: 20px; }
            .info { font-size: 9px; color: #334155; }
            .info-row { display: flex; gap: 4px; margin-bottom: 2px; }
            .info-label { color: #64748b; min-width: 45px; }
            .info-value { font-weight: 500; }
            .barcode { position: absolute; bottom: 8px; right: 12px; font-family: monospace; font-size: 8px; color: #94a3b8; }
          </style>
        </head>
        <body>
          <div class="cards-container">${cardsHtml}</div>
        </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800">
          Cetak Kartu Siswa ({selectedSiswa.length} dipilih)
        </h3>
        <button
          onClick={handlePrintAll}
          disabled={selectedSiswa.length === 0}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          <Printer className="w-4 h-4" />
          Cetak {selectedSiswa.length} Kartu
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={printAll}
              onChange={handleSelectAll}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <span className="text-sm font-medium text-gray-700">Pilih Semua Siswa</span>
          </label>
        </div>
        <div className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
          {siswaList.map((siswa) => (
            <label
              key={siswa.nisn}
              className="flex items-center gap-4 p-4 hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <input
                type="checkbox"
                checked={selectedSiswa.includes(siswa.nisn)}
                onChange={() => handleToggleSiswa(siswa.nisn)}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                {siswa.jk === 'L' ? '👨' : '👩'}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">{siswa.namaSiswa}</p>
                <p className="text-xs text-gray-500">NISN: {siswa.nisn} | {siswa.kelas}</p>
              </div>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
