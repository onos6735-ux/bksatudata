import { useState } from 'react';
import { Plus, Edit, Trash2, Eye, Printer, Calendar, MapPin, FileText, X } from 'lucide-react';
import { CatatanAnekdot as CatatanAnekdotType } from '../types';
import { DB, formatTanggalTabel } from '../utils/db';

// Sample data for demonstration
const DEFAULT_CATATAN: CatatanAnekdotType[] = [
  {
    id: 'CA001',
    tanggal: '2024-01-10',
    nisn: '0098234121',
    namaSiswa: 'Ahmad Rifai Uswanas',
    kelas: 'IX-A',
    lokasi: 'Ruang Kelas IX-A',
    pencatat: 'Marlina Gewab, S.Psi.',
    peristiwa: 'Siswa terlihat sangat antusias saat mengikuti diskusi kelompok tentang tata bahasa. Dia berhasil menjelaskan konsep kepada teman-temannya dengan sangat baik.',
    interpretasi: 'Siswa memiliki kemampuan interpersonal yang baik dan dapat menjadi pemimpin dalam kelompok. Perlu didorong untuk terus mengembangkan potensi kepemimpinannya.',
    tindakLanjut: 'Memberikan kesempatan kepada siswa untuk menjadi ketua kelompok dalam proyek selanjutnya.'
  },
  {
    id: 'CA002',
    tanggal: '2024-01-12',
    nisn: '0108765432',
    namaSiswa: 'Dian Safitri Gewab',
    kelas: 'VIII-B',
    lokasi: 'Perpustakaan Sekolah',
    pencatat: 'Dra. Sri Wahyuni, M.Pd.',
    peristiwa: 'Siswa ditemukan sedang membaca buku Ensiklopedia Sains saat jam istirahat. Dia tampak sangat fokus dan antusias.',
    interpretasi: 'Siswa memiliki minat yang tinggi terhadap ilmu pengetahuan. Kecenderungan belajar visual-visual sangat kuat.',
    tindakLanjut: 'Rekomendasikan siswa untuk mengikuti olimpiade sains dan berikan akses ke bahan bacaan lanjutan.'
  },
  {
    id: 'CA003',
    tanggal: '2024-01-15',
    nisn: '0087654323',
    namaSiswa: 'Yulianus Kmur',
    kelas: 'VII-A',
    lokasi: 'Halaman Sekolah',
    pencatat: 'Drs. Bambang Sutrisno',
    peristiwa: 'Siswa terlihat duduk sendirian di pojok halaman saat istirahat. Dia tampak sedih dan tidak mau bergabung dengan teman-temannya.',
    interpretasi: 'Siswa mengalami kesulitan dalam sosialisasi. Perlu dilakukan pendekatan lebih intensif untuk memahami penyebab perilaku tersebut.',
    tindakLanjut: 'Lakukan konseling individual untuk menggali lebih dalam tentang kondisi siswa. Koordinasi dengan wali kelas.'
  }
];

export default function CatatanAnekdotComponent() {
  const [catatanList, setCatatanList] = useState<CatatanAnekdotType[]>(() => {
    const stored = localStorage.getItem('bk_satudata_catatanAnekdot');
    return stored ? JSON.parse(stored) : DEFAULT_CATATAN;
  });
  
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<'add' | 'edit' | 'view'>('add');
  const [selectedItem, setSelectedItem] = useState<CatatanAnekdotType | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [formData, setFormData] = useState<Partial<CatatanAnekdotType>>({
    tanggal: new Date().toISOString().split('T')[0],
    nisn: '',
    namaSiswa: '',
    kelas: '',
    lokasi: '',
    pencatat: '',
    peristiwa: '',
    interpretasi: '',
    tindakLanjut: ''
  });

  const siswaList = DB.getSiswa();
  const guruList = DB.getGuru();
  const identitas = DB.getIdentitas();

  const saveToStorage = (data: CatatanAnekdotType[]) => {
    localStorage.setItem('bk_satudata_catatanAnekdot', JSON.stringify(data));
    setCatatanList(data);
  };

  const handleOpenModal = (type: 'add' | 'edit' | 'view', item?: CatatanAnekdotType) => {
    setModalType(type);
    if (item) {
      setSelectedItem(item);
      setFormData(item);
    } else {
      setSelectedItem(null);
      setFormData({
        tanggal: new Date().toISOString().split('T')[0],
        nisn: '',
        namaSiswa: '',
        kelas: '',
        lokasi: '',
        pencatat: '',
        peristiwa: '',
        interpretasi: '',
        tindakLanjut: ''
      });
    }
    setShowModal(true);
  };

  const handleSiswaSelect = (nisn: string) => {
    const siswa = siswaList.find(s => s.nisn === nisn);
    if (siswa) {
      setFormData({
        ...formData,
        nisn: siswa.nisn,
        namaSiswa: siswa.namaSiswa,
        kelas: siswa.kelas
      });
    }
  };

  const handleSave = () => {
    if (!formData.nisn || !formData.peristiwa) {
      alert('Harap isi minimal NISN dan Peristiwa!');
      return;
    }

    if (modalType === 'edit' && selectedItem) {
      const updated = catatanList.map(c => 
        c.id === selectedItem.id ? { ...c, ...formData } as CatatanAnekdotType : c
      );
      saveToStorage(updated);
    } else {
      const newItem: CatatanAnekdotType = {
        id: `CA${Date.now()}`,
        tanggal: formData.tanggal || new Date().toISOString().split('T')[0],
        nisn: formData.nisn || '',
        namaSiswa: formData.namaSiswa || '',
        kelas: formData.kelas || '',
        lokasi: formData.lokasi || '',
        pencatat: formData.pencatat || '',
        peristiwa: formData.peristiwa || '',
        interpretasi: formData.interpretasi || '',
        tindakLanjut: formData.tindakLanjut || ''
      };
      saveToStorage([...catatanList, newItem]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Hapus catatan anekdot ini?')) {
      saveToStorage(catatanList.filter(c => c.id !== id));
    }
  };

  const handlePrint = (item: CatatanAnekdotType) => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      // Generate kop surat header
      const kopSuratHtml = identitas.kopSuratUrl 
        ? `<div style="text-align: center; margin-bottom: 20px;"><img src="${identitas.kopSuratUrl}" style="max-width: 100%; height: auto; max-height: 120px;" /></div>`
        : `<div class="header">
            <div style="display: flex; align-items: center; justify-content: center; gap: 20px; margin-bottom: 15px;">
              ${identitas.logoUrl ? `<img src="${identitas.logoUrl}" style="width: 80px; height: 80px; object-fit: contain;" />` : ''}
              <div style="text-align: left;">
                <h1 style="font-size: 18px; margin: 0; text-transform: uppercase;">${identitas.namaSekolah}</h1>
                <p style="font-size: 11px; margin: 5px 0 0 0; color: #333;">${identitas.alamat}</p>
                <p style="font-size: 10px; margin: 2px 0 0 0; color: #666;">Telp: ${identitas.telepon} | Email: ${identitas.email}</p>
              </div>
            </div>
            <hr style="border: 2px solid #000; margin: 0;">
          </div>`;

      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Catatan Anekdot - ${item.namaSiswa}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; line-height: 1.6; }
            .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 15px; margin-bottom: 20px; }
            h1 { font-size: 18px; margin: 0; }
            h2 { font-size: 14px; color: #666; margin: 5px 0 0 0; }
            .info-grid { display: grid; grid-template-columns: 150px 1fr; gap: 8px; margin-bottom: 20px; font-size: 12px; }
            .info-label { font-weight: bold; }
            .section { margin-bottom: 20px; }
            .section-title { font-weight: bold; border-bottom: 1px solid #ccc; padding-bottom: 5px; margin-bottom: 10px; font-size: 12px; }
            .section-content { font-size: 12px; text-align: justify; }
            .footer { margin-top: 40px; display: flex; justify-content: space-between; font-size: 12px; }
            .signature { text-align: center; }
            .signature-line { border-top: 1px solid #000; width: 150px; margin-top: 60px; }
          </style>
        </head>
        <body>
          ${kopSuratHtml}
          <div style="text-align: center; margin-bottom: 25px;">
            <h2 style="font-size: 16px; text-decoration: underline; margin-bottom: 5px;">CATATAN ANEKDOTAL</h2>
            <p style="font-size: 12px; color: #666;">Layanan Bimbingan & Konseling</p>
          </div>
          <div class="info-grid">
            <span class="info-label">Tanggal</span>
            <span>: ${formatTanggalTabel(item.tanggal)}</span>
            <span class="info-label">Nama Siswa</span>
            <span>: ${item.namaSiswa}</span>
            <span class="info-label">NISN</span>
            <span>: ${item.nisn}</span>
            <span class="info-label">Kelas</span>
            <span>: ${item.kelas}</span>
            <span class="info-label">Lokasi</span>
            <span>: ${item.lokasi || '-'}</span>
            <span class="info-label">Pencatat</span>
            <span>: ${item.pencatat || '-'}</span>
          </div>
          <div class="section">
            <div class="section-title">PERISTIWA / OBSERVASI</div>
            <div class="section-content">${item.peristiwa}</div>
          </div>
          <div class="section">
            <div class="section-title">INTERPRETASI / ANALISIS</div>
            <div class="section-content">${item.interpretasi || '-'}</div>
          </div>
          <div class="section">
            <div class="section-title">TINDAK LANJUT</div>
            <div class="section-content">${item.tindakLanjut || '-'}</div>
          </div>
          <div class="footer">
            <div>
              <p>Dicetak: ${new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
            <div class="signature">
              <p>${item.lokasi || 'Fakfak'}, ${formatTanggalTabel(item.tanggal)}</p>
              <p>Konselor BK,</p>
              <div class="signature-line"></div>
              <p><strong>${item.pencatat || '________________'}</strong></p>
            </div>
          </div>
        </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const filteredList = catatanList.filter(c => 
    c.namaSiswa.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.nisn.includes(searchTerm) ||
    c.kelas.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">Catatan Anekdot</h2>
          <p className="text-sm text-gray-500">Total {catatanList.length} catatan tercatat</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Cari siswa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-4 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-48"
            />
          </div>
          <button 
            onClick={() => handleOpenModal('add')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Tambah Catatan
          </button>
        </div>
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-700">
          <strong>Catatan Anekdot</strong> adalah catatan mengenai peristiwa atau tingkah laku siswa yang dianggap penting dan signifikan, yang ditulis secara jujur, apa adanya, dan terinci.
        </p>
      </div>

      {/* Catatan List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredList.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-400">
            <FileText className="w-12 h-12 mx-auto mb-4" />
            <p>Belum ada catatan anekdot</p>
            <button 
              onClick={() => handleOpenModal('add')}
              className="mt-4 text-blue-600 hover:underline"
            >
              + Tambah Catatan Sekarang
            </button>
          </div>
        ) : (
          filteredList.map((catatan) => (
            <div key={catatan.id} className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                    <FileText className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{catatan.namaSiswa}</p>
                    <p className="text-xs text-gray-500">{catatan.kelas} • {catatan.nisn}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{formatTanggalTabel(catatan.tanggal)}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{catatan.lokasi || '-'}</span>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-3 mb-4">
                <p className="text-xs font-medium text-gray-500 mb-1">Peristiwa:</p>
                <p className="text-sm text-gray-700 line-clamp-3">{catatan.peristiwa}</p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <span className="text-xs text-gray-400">{catatan.pencatat}</span>
                <div className="flex gap-1">
                  <button 
                    onClick={() => handleOpenModal('view', catatan)}
                    className="p-1.5 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Lihat Detail"
                  >
                    <Eye className="w-4 h-4 text-blue-600" />
                  </button>
                  <button 
                    onClick={() => handleOpenModal('edit', catatan)}
                    className="p-1.5 hover:bg-amber-50 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4 text-amber-600" />
                  </button>
                  <button 
                    onClick={() => handlePrint(catatan)}
                    className="p-1.5 hover:bg-emerald-50 rounded-lg transition-colors"
                    title="Cetak"
                  >
                    <Printer className="w-4 h-4 text-emerald-600" />
                  </button>
                  <button 
                    onClick={() => handleDelete(catatan.id)}
                    className="p-1.5 hover:bg-red-50 rounded-lg transition-colors"
                    title="Hapus"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-xl" onClick={e => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-gray-100 p-4 flex items-center justify-between z-10">
              <h3 className="text-lg font-semibold text-gray-800">
                {modalType === 'add' ? 'Tambah Catatan Anekdot' : 
                 modalType === 'edit' ? 'Edit Catatan Anekdot' : 'Detail Catatan Anekdot'}
              </h3>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
              {modalType === 'view' && selectedItem ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500">Tanggal</p>
                      <p className="text-sm font-medium">{formatTanggalTabel(selectedItem.tanggal)}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500">Lokasi</p>
                      <p className="text-sm font-medium">{selectedItem.lokasi || '-'}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500">Nama Siswa</p>
                      <p className="text-sm font-medium">{selectedItem.namaSiswa}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500">Kelas / NISN</p>
                      <p className="text-sm font-medium">{selectedItem.kelas} / {selectedItem.nisn}</p>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-xs font-medium text-gray-500 mb-2">PERISTIWA / OBSERVASI</p>
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">{selectedItem.peristiwa}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-xs font-medium text-gray-500 mb-2">INTERPRETASI / ANALISIS</p>
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">{selectedItem.interpretasi || '-'}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-xs font-medium text-gray-500 mb-2">TINDAK LANJUT</p>
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">{selectedItem.tindakLanjut || '-'}</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-3">
                    <p className="text-xs text-blue-600">Pencatat: {selectedItem.pencatat}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal *</label>
                      <input
                        type="date"
                        value={formData.tanggal || ''}
                        onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi</label>
                      <input
                        type="text"
                        value={formData.lokasi || ''}
                        onChange={(e) => setFormData({ ...formData, lokasi: e.target.value })}
                        placeholder="Ruang kelas, halaman, dll"
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Siswa *</label>
                    <select
                      value={formData.nisn || ''}
                      onChange={(e) => handleSiswaSelect(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Pilih Siswa</option>
                      {siswaList.map(s => (
                        <option key={s.nisn} value={s.nisn}>{s.namaSiswa} ({s.kelas})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Pencatat / Konselor</label>
                    <select
                      value={formData.pencatat || ''}
                      onChange={(e) => setFormData({ ...formData, pencatat: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Pilih Konselor</option>
                      {guruList.map(g => (
                        <option key={g.nip} value={g.nama}>{g.nama}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Peristiwa / Observasi *</label>
                    <textarea
                      value={formData.peristiwa || ''}
                      onChange={(e) => setFormData({ ...formData, peristiwa: e.target.value })}
                      rows={4}
                      placeholder="Deskripsikan peristiwa atau perilaku siswa yang diamati secara jujur dan terinci..."
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Interpretasi / Analisis</label>
                    <textarea
                      value={formData.interpretasi || ''}
                      onChange={(e) => setFormData({ ...formData, interpretasi: e.target.value })}
                      rows={3}
                      placeholder="Analisis atau interpretasi mengenai peristiwa yang diamati..."
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tindak Lanjut</label>
                    <textarea
                      value={formData.tindakLanjut || ''}
                      onChange={(e) => setFormData({ ...formData, tindakLanjut: e.target.value })}
                      rows={3}
                      placeholder="Rencana tindak lanjut yang akan dilakukan..."
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                    <button 
                      onClick={() => setShowModal(false)}
                      className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                    >
                      Batal
                    </button>
                    <button 
                      onClick={handleSave}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Simpan
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
