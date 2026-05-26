import { useState, useMemo } from 'react';
import { AsesmenSiswa, Siswa, Kelas } from '../../types';
import { cn } from '../../utils/cn';
import { BarChart3, Users, School, User } from 'lucide-react';

interface ViewerProps {
  data: AsesmenSiswa[];
  siswaList: Siswa[];
  kelasList: Kelas[];
  jenis: 'Daftar Cek Masalah' | 'Tes Gaya Belajar' | 'Tes Minat Bakat';
}

export function AsesmenResultViewer({ data, siswaList, kelasList, jenis }: ViewerProps) {
  const [filterMode, setFilterMode] = useState<'semua' | 'kelas' | 'individu'>('semua');
  const [filterValue, setFilterValue] = useState('');

  const filteredData = useMemo(() => {
    if (filterMode === 'semua') return data;
    if (filterMode === 'kelas') return data.filter(d => d.kelas === filterValue);
    if (filterMode === 'individu') return data.filter(d => d.nisn === filterValue);
    return data;
  }, [data, filterMode, filterValue]);

  // Parser hasil
  const parsedData = useMemo(() => filteredData.map(d => {
    try {
      return { ...d, parsedHasil: JSON.parse(d.hasil) };
    } catch {
      return { ...d, parsedHasil: null };
    }
  }), [filteredData]);

  // Hitung Statistik
  const statistics = useMemo(() => {
    if (parsedData.length === 0) return [];
    
    // Logika untuk RIASEC/DCM (JSON)
    if (jenis !== 'Tes Gaya Belajar' && parsedData[0]?.parsedHasil) {
      const totals: Record<string, number> = {};
      parsedData.forEach(d => {
        d.parsedHasil.forEach((h: any) => {
          const cat = h.kategori || h.name;
          const skor = h.skorYa || h.skor;
          totals[cat] = (totals[cat] || 0) + skor;
        });
      });
      return Object.entries(totals).map(([kategori, total]) => ({
        kategori,
        rataRata: (total / parsedData.length).toFixed(1)
      }));
    }
    return [];
  }, [parsedData, jenis]);

  return (
    <div className="space-y-6">
      {/* Filter */}
      <div className="flex flex-wrap gap-4 bg-gray-50 p-4 rounded-lg">
        <select onChange={(e) => { setFilterMode(e.target.value as any); setFilterValue(''); }} className="px-3 py-2 border rounded-lg text-sm">
          <option value="semua">Kelompok (Semua)</option>
          <option value="kelas">Per Kelas</option>
          <option value="individu">Per Individu</option>
        </select>
        
        {filterMode === 'kelas' && (
          <select onChange={(e) => setFilterValue(e.target.value)} className="px-3 py-2 border rounded-lg text-sm">
            <option value="">Pilih Kelas</option>
            {kelasList.map(k => <option key={k.namaKelas} value={k.namaKelas}>{k.namaKelas}</option>)}
          </select>
        )}
        
        {filterMode === 'individu' && (
          <select onChange={(e) => setFilterValue(e.target.value)} className="px-3 py-2 border rounded-lg text-sm w-64">
            <option value="">Pilih Siswa</option>
            {siswaList.map(s => <option key={s.nisn} value={s.nisn}>{s.namaSiswa} ({s.kelas})</option>)}
          </select>
        )}
      </div>

      {/* Grafik Statistik */}
      {statistics.length > 0 && (
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-600" /> Statistik Rata-rata
          </h3>
          <div className="space-y-3">
            {statistics.map(stat => (
              <div key={stat.kategori}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{stat.kategori}</span>
                  <span className="font-bold">{stat.rataRata}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3">
                  <div className="bg-indigo-500 h-3 rounded-full" style={{ width: `${Number(stat.rataRata) * 5}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tabel */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-5 py-3 text-left">Nama</th>
              <th className="px-5 py-3 text-left">Kelas</th>
              <th className="px-5 py-3 text-left">Hasil Utama</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {parsedData.map((d, i) => (
              <tr key={i}>
                <td className="px-5 py-3">{d.namaSiswa}</td>
                <td className="px-5 py-3">{d.kelas}</td>
                <td className="px-5 py-3 font-medium text-blue-600">
                  {jenis === 'Tes Gaya Belajar' ? d.hasil : (d.parsedHasil?.[0]?.kategori || 'Lihat Detail')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
