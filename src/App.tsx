import { useState, useMemo } from 'react';
import {
  Users, GraduationCap, School, Calendar, FileText, 
  BookOpen, ClipboardList, Home, LayoutDashboard,
  Search, Plus, Edit, Trash2, Eye, X,
  CheckCircle, XCircle, Clock, User,
  Mail, Phone, Heart, Settings,
  Menu, AlertTriangle, PieChart,
  BarChart3, Printer, LogOut, CreditCard, FileCheck, Download, Upload, Database,
  ChevronLeft, ChevronRight, Brain, Target
} from 'lucide-react';
import { 
  IdentitasSekolah, Siswa, GuruBK, Kelas, LayananBK, 
  AsesmenSiswa, SuratBK, JadwalKonseling, BukuKasus, HomeVisit
} from './types';
import { DB, formatTanggalIndonesia, formatTanggalTabel } from './utils/db';
import { cn } from './utils/cn';
import LoginPage from './components/LoginPage';
import * as ExportPDF from './utils/exportUtils';
import { DaftarCekMasalah, TesGayaBelajar, TesMinatBakat } from './components/assesmen/AsesmenForms';
import CatatanAnekdotComponent from './components/CatatanAnekdot';
import { AsesmenResultViewer } from './components/assesmen/AsesmenResultViewer';

// Export Buttons Component
const ExportButtons = ({ 
  onExportPDF, 
  onExportExcel 
}: { 
  onExportPDF: () => void; 
  onExportExcel: () => void; 
}) => (
  <div className="flex items-center gap-2">
    <button 
      type="button"
      onClick={(e) => {
        e.preventDefault();
        onExportPDF();
      }}
      className="flex items-center gap-2 px-3 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 transition-colors"
    >
      <FileText className="w-4 h-4" />
      Cetak pdf
    </button>
    <button 
      type="button"
      onClick={(e) => {
        e.preventDefault();
        onExportExcel();
      }}
      className="flex items-center gap-2 px-3 py-2 bg-emerald-600 text-white rounded-lg text-sm hover:bg-emerald-700 transition-colors"
    >
      <FileCheck className="w-4 h-4" />
      Excel
    </button>
  </div>
);

// Toast Component
const Toast = ({ message, type, onClose }: { message: string; type: 'success' | 'error'; onClose: () => void }) => (
  <div className={cn(
    "fixed bottom-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg animate-slide-up",
    type === 'success' ? 'bg-emerald-500' : 'bg-red-500'
  )} onClick={onClose}>
    {type === 'success' ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
    <span className="text-sm font-medium text-white">{message}</span>
  </div>
);

// Modal Component
const Modal = ({ isOpen, onClose, title, children, maxWidth = 'max-w-2xl' }: { isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode; maxWidth?: string }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className={cn("bg-white rounded-2xl w-full max-h-[90vh] overflow-hidden shadow-xl", maxWidth)} onClick={e => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b border-gray-100 p-4 flex items-center justify-between z-10">
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          {children}
        </div>
      </div>
    </div>
  );
};

// Main App Component
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [session, setSession] = useState<{ role: 'admin' | 'siswa'; username: string; siswaData?: Siswa } | null>(null);
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Modal states
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [editMode, setEditMode] = useState(false);

  // Data states
  const [identitas, setIdentitas] = useState<IdentitasSekolah>(DB.getIdentitas());
  const [siswaList, setSiswaList] = useState<Siswa[]>(DB.getSiswa());
  const [guruList, setGuruList] = useState<GuruBK[]>(DB.getGuru());
  const [kelasList, setKelasList] = useState<Kelas[]>(DB.getKelas());
  const [layananList, setLayananList] = useState<LayananBK[]>(DB.getLayanan());
  const [asesmenList, setAsesmenList] = useState<AsesmenSiswa[]>(DB.getAsesmen());
  const [suratList, setSuratList] = useState<SuratBK[]>(DB.getSurat());
  const [jadwalList, setJadwalList] = useState<JadwalKonseling[]>(DB.getJadwal());
  const [kasusList, setKasusList] = useState<BukuKasus[]>(DB.getKasus());
  const [homeVisitList, setHomeVisitList] = useState<HomeVisit[]>(DB.getHomeVisit());
  const [activities, setActivities] = useState(DB.getActivities());

  // Form states
  const [formData, setFormData] = useState<any>({});
  
  // Calendar state
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Toast function
  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Refresh data
  const refreshData = () => {
    setIdentitas(DB.getIdentitas());
    setSiswaList(DB.getSiswa());
    setGuruList(DB.getGuru());
    setKelasList(DB.getKelas());
    setLayananList(DB.getLayanan());
    setAsesmenList(DB.getAsesmen());
    setSuratList(DB.getSurat());
    setJadwalList(DB.getJadwal());
    setKasusList(DB.getKasus());
    setHomeVisitList(DB.getHomeVisit());
    setActivities(DB.getActivities());
  };

  // Handle Login
  const handleLogin = (role: 'admin' | 'siswa', username: string, siswaData?: Siswa) => {
    setSession({ role, username, siswaData });
    setIsLoggedIn(true);
    if (role === 'siswa') {
      setCurrentTab('profil');
    }
  };

  // Handle Logout
  const handleLogout = () => {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
      setIsLoggedIn(false);
      setSession(null);
      setCurrentTab('dashboard');
    }
  };

  // Menu items for admin
  const adminMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'kalender', label: 'Kalender BK', icon: Calendar },
    { id: 'siswa', label: 'Data Siswa', icon: Users },
    { id: 'guru', label: 'Guru BK', icon: GraduationCap },
    { id: 'kelas', label: 'Data Kelas', icon: School },
    { id: 'layanan', label: 'Layanan BK', icon: Heart },
    { id: 'asesmen', label: 'Asesmen', icon: ClipboardList },
    { id: 'catatan-anekdotal', label: 'Catatan Anekdot', icon: FileText },
    { id: 'surat', label: 'Surat BK', icon: FileText },
    { id: 'jadwal', label: 'Jadwal', icon: Calendar },
    { id: 'kasus', label: 'Buku Kasus', icon: BookOpen },
    { id: 'homevisit', label: 'Home Visit', icon: Home },
    { id: 'cetak', label: 'Cetak Kartu', icon: CreditCard },
    { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
  ];

  // Menu items for siswa
  const siswaMenuItems = [
    { id: 'profil', label: 'Profil Saya', icon: User },
    { id: 'jadwal-saya', label: 'Jadwal Konseling', icon: Calendar },
    { id: 'layanan-saya', label: 'Layanan BK', icon: Heart },
    { id: 'asesmen-saya', label: 'Hasil Asesmen', icon: FileCheck },
    { id: 'cek-masalah', label: 'Cek Masalah', icon: AlertTriangle },
    { id: 'gaya-belajar', label: 'Tes Gaya Belajar', icon: Heart },
    { id: 'minat-bakat', label: 'Tes Minat Bakat', icon: GraduationCap },
  ];

  const menuItems = session?.role === 'admin' ? adminMenuItems : siswaMenuItems;

  // Helper functions
  const getGenderIcon = (jk: 'L' | 'P') => jk === 'L' ? '👨' : '👩';
  
  // Open modal for add/edit/view
  const openModal = (type: string, item?: any, edit = false) => {
    setModalType(type);
    setSelectedItem(item || null);
    setEditMode(edit);
    setFormData(item || getDefaults(type));
    setModalOpen(true);
  };

  // Get defaults for new items
  const getDefaults = (type: string) => {
    switch (type) {
      case 'siswa': return { nisn: '', namaSiswa: '', kelas: kelasList[0]?.namaKelas || '', jk: 'L', agama: 'Islam', orangTua: '', alamat: '', noHp: '' };
      case 'guru': return { nip: '', nama: '', jk: 'L', jabatan: 'Guru BK', noHp: '', email: '' };
      case 'kelas': return { namaKelas: '', tingkat: 'VII', waliKelas: '' };
      case 'layanan': return { tanggal: new Date().toISOString().split('T')[0], jenisLayanan: 'Konseling Individual', nisn: '', namaSiswa: '', kelas: '', topik: '', konselor: guruList[0]?.nama || '', uraian: '', hasil: '' };
      case 'asesmen': return { tanggal: new Date().toISOString().split('T')[0], nisn: '', namaSiswa: '', kelas: '', jenisAsesmen: 'Tes Gaya Belajar', hasil: '' };
      case 'surat': return { nomorSurat: '', tanggal: new Date().toISOString().split('T')[0], jenisSurat: 'Surat Panggilan Siswa', nisn: '', namaSiswa: '', kelas: '', detail: '' };
      case 'jadwal': return { tanggal: new Date().toISOString().split('T')[0], waktu: '08:00 - 09:00', nisn: '', namaSiswa: '', kelas: '', nipGuru: '', namaGuru: '', tipeKonseling: 'Individu', statusKehadiran: 'Menunggu', keterangan: '' };
      case 'kasus': return { tanggal: new Date().toISOString().split('T')[0], nisn: '', namaSiswa: '', kelas: '', jenisKasus: 'Ringan', status: 'Dalam Proses', deskripsiKasus: '', tindakLanjut: '' };
      case 'homevisit': return { tanggalKunjungan: new Date().toISOString().split('T')[0], nisn: '', namaSiswa: '', kelas: '', petugas: guruList[0]?.nama || '', tujuanKunjungan: '', alamat: '', temuan: '', rekomendasi: '' };
      default: return {};
    }
  };

  // Handle save
  const handleSave = () => {
    try {
      if (modalType === 'siswa') {
        if (editMode) {
          DB.updateSiswa(selectedItem.id, formData);
          showToast('Data siswa berhasil diperbarui');
        } else {
          DB.addSiswa(formData);
          showToast('Data siswa berhasil ditambahkan');
        }
      } else if (modalType === 'guru') {
        if (editMode) {
          DB.updateGuru(selectedItem.id, formData);
          showToast('Data guru berhasil diperbarui');
        } else {
          DB.addGuru(formData);
          showToast('Data guru berhasil ditambahkan');
        }
      } else if (modalType === 'kelas') {
        if (editMode) {
          DB.updateKelas(selectedItem.id, formData);
          showToast('Data kelas berhasil diperbarui');
        } else {
          DB.addKelas(formData);
          showToast('Data kelas berhasil ditambahkan');
        }
      } else if (modalType === 'layanan') {
        if (editMode) {
          DB.updateLayanan(selectedItem.id, formData);
          showToast('Layanan berhasil diperbarui');
        } else {
          DB.addLayanan(formData);
          showToast('Layanan berhasil ditambahkan');
        }
      } else if (modalType === 'asesmen') {
        if (editMode) {
          DB.updateAsesmen(selectedItem.id, formData);
          showToast('Asesmen berhasil diperbarui');
        } else {
          DB.addAsesmen(formData);
          showToast('Asesmen berhasil ditambahkan');
        }
      } else if (modalType === 'surat') {
        if (!editMode) {
          DB.addSurat(formData);
          showToast('Surat berhasil dibuat');
        }
      } else if (modalType === 'jadwal') {
        if (editMode) {
          DB.updateJadwal(selectedItem.id, formData);
          showToast('Jadwal berhasil diperbarui');
        } else {
          DB.addJadwal(formData);
          showToast('Jadwal berhasil ditambahkan');
        }
      } else if (modalType === 'kasus') {
        if (editMode) {
          DB.updateKasus(selectedItem.id, formData);
          showToast('Kasus berhasil diperbarui');
        } else {
          DB.addKasus(formData);
          showToast('Kasus berhasil ditambahkan');
        }
      } else if (modalType === 'homevisit') {
        if (editMode) {
          DB.updateHomeVisit(selectedItem.id, formData);
          showToast('Home visit berhasil diperbarui');
        } else {
          DB.addHomeVisit(formData);
          showToast('Home visit berhasil ditambahkan');
        }
      } else if (modalType === 'identitas') {
        DB.saveIdentitas(formData);
        setIdentitas(formData);
        showToast('Identitas sekolah berhasil disimpan');
      }
      refreshData();
      setModalOpen(false);
    } catch (error: any) {
      showToast(error.message || 'Terjadi kesalahan', 'error');
    }
  };

  // Handle delete
  const handleDelete = (type: string, id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus data ini?')) return;
    
    if (type === 'siswa') DB.deleteSiswa(id);
    else if (type === 'guru') DB.deleteGuru(id);
    else if (type === 'kelas') DB.deleteKelas(id);
    else if (type === 'layanan') DB.deleteLayanan(id);
    else if (type === 'asesmen') DB.deleteAsesmen(id);
    else if (type === 'surat') DB.deleteSurat(id);
    else if (type === 'jadwal') DB.deleteJadwal(id);
    else if (type === 'kasus') DB.deleteKasus(id);
    else if (type === 'homevisit') DB.deleteHomeVisit(id);
    
    refreshData();
    showToast('Data berhasil dihapus');
  };

  // Handle siswa selection to auto-fill
  const handleSiswaSelect = (nisn: string) => {
    const siswa = siswaList.find(s => s.nisn === nisn);
    if (siswa) {
      setFormData({ ...formData, nisn: siswa.nisn, namaSiswa: siswa.namaSiswa, kelas: siswa.kelas });
    }
  };

  // Dashboard Statistics
  const stats = useMemo(() => ({
    totalSiswa: siswaList.length,
    totalGuru: guruList.length,
    totalLayanan: layananList.length,
    totalKasus: kasusList.length,
    kasusProses: kasusList.filter(k => k.status === 'Dalam Proses').length,
    kasusSelesai: kasusList.filter(k => k.status === 'Selesai').length,
    kasusRujuk: kasusList.filter(k => k.status === 'Dirujuk').length,
    totalJadwal: jadwalList.length,
    jadwalHariIni: jadwalList.filter(j => j.tanggal === new Date().toISOString().split('T')[0]).length,
  }), [siswaList, guruList, layananList, kasusList, jadwalList]);

  // Service categories for chart
  const serviceCategories = ['Klasikal', 'Bimbingan Belajar', 'Bimbingan Pribadi', 'Bimbingan Sosial', 'Bimbingan Karier', 'Konseling Individual', 'Konseling Kelompok'];
  const layananCount = useMemo(() => {
    const counts: Record<string, number> = {};
    serviceCategories.forEach(cat => {
      counts[cat] = layananList.filter(l => l.jenisLayanan === cat).length;
    });
    return counts;
  }, [layananList]);

  // Show login page if not logged in
  // if (!isLoggedIn) {
  //   return <LoginPage onLogin={handleLogin} />;
  // }

  // Import Siswa from Excel
  const handleImportSiswa = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        // Simple CSV parsing for demo
        const text = event.target?.result as string;
        const lines = text.split('\n').filter(l => l.trim());
        const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
        
        let imported = 0;
        for (let i = 1; i < lines.length; i++) {
          const values = lines[i].split(',');
          const siswa = {
            nisn: values[headers.indexOf('nisn')] || '',
            namaSiswa: values[headers.indexOf('nama')] || values[headers.indexOf('namasiswa')] || '',
            kelas: values[headers.indexOf('kelas')] || '',
            jk: (values[headers.indexOf('jk')] || 'L') as 'L' | 'P',
            agama: values[headers.indexOf('agama')] || 'Islam',
            orangTua: values[headers.indexOf('orangtua')] || '',
            alamat: values[headers.indexOf('alamat')] || '',
            noHp: values[headers.indexOf('nohp')] || values[headers.indexOf('hp')] || ''
          };
          
          if (siswa.nisn && siswa.namaSiswa) {
            try {
              DB.addSiswa(siswa);
              imported++;
            } catch (e) {
              // Skip duplicate
            }
          }
        }
        
        refreshData();
        showToast(`Berhasil import ${imported} data siswa`, 'success');
      } catch (error) {
        showToast('Gagal import data. Pastikan format file benar.', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Export Data to CSV
  const handleExportSiswa = () => {
    const headers = ['NISN', 'Nama Siswa', 'Kelas', 'JK', 'Agama', 'Orang Tua', 'Alamat', 'No HP'];
    const rows = siswaList.map(s => 
      [s.nisn, s.namaSiswa, s.kelas, s.jk, s.agama, s.orangTua, s.alamat, s.noHp].join(',')
    );
    
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `data_siswa_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Data siswa berhasil diexport', 'success');
  };



  // Backup & Restore
  const handleBackupData = () => {
    const backup = {
      identitas: DB.getIdentitas(),
      siswa: DB.getSiswa(),
      guru: DB.getGuru(),
      kelas: DB.getKelas(),
      layanan: DB.getLayanan(),
      asesmen: DB.getAsesmen(),
      surat: DB.getSurat(),
      jadwal: DB.getJadwal(),
      kasus: DB.getKasus(),
      homevisit: DB.getHomeVisit(),
      backupDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_bk_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup berhasil dibuat', 'success');
  };

  const handleRestoreData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const backup = JSON.parse(event.target?.result as string);
        
        if (backup.identitas) DB.saveIdentitas(backup.identitas);
        if (backup.siswa) localStorage.setItem('bk_satudata_siswa', JSON.stringify(backup.siswa));
        if (backup.guru) localStorage.setItem('bk_satudata_guru', JSON.stringify(backup.guru));
        if (backup.kelas) localStorage.setItem('bk_satudata_kelas', JSON.stringify(backup.kelas));
        if (backup.layanan) localStorage.setItem('bk_satudata_layanan', JSON.stringify(backup.layanan));
        if (backup.asesmen) localStorage.setItem('bk_satudata_asesmen', JSON.stringify(backup.asesmen));
        if (backup.surat) localStorage.setItem('bk_satudata_surat', JSON.stringify(backup.surat));
        if (backup.jadwal) localStorage.setItem('bk_satudata_jadwal', JSON.stringify(backup.jadwal));
        if (backup.kasus) localStorage.setItem('bk_satudata_kasus', JSON.stringify(backup.kasus));
        if (backup.homevisit) localStorage.setItem('bk_satudata_homevisit', JSON.stringify(backup.homevisit));
        
        refreshData();
        showToast('Data berhasil direstore dari backup', 'success');
      } catch (error) {
        showToast('Gagal restore data. File backup tidak valid.', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  

  // Dashboard Statistics
  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <School className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">{identitas.namaSekolah}</h1>
            <p className="text-blue-100">NPSN: {identitas.npsn} | {identitas.alamat}</p>
            <p className="text-blue-200 text-sm mt-1">Selamat Datang, {session?.username === 'admin' ? 'Administrator' : session?.username}</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Total Siswa', value: stats.totalSiswa, icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-100', tab: 'siswa' },
          { title: 'Layanan BK', value: stats.totalLayanan, icon: Heart, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100', tab: 'layanan' },
          { title: 'Kasus Siswa', value: stats.totalKasus, icon: AlertTriangle, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100', tab: 'kasus' },
          { title: 'Jadwal Konseling', value: stats.totalJadwal, icon: Calendar, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100', tab: 'jadwal' }
        ].map((stat, i) => (
          <button
            key={i}
            onClick={() => setCurrentTab(stat.tab)}
            className={cn("flex items-center justify-between p-6 bg-white border rounded-2xl shadow-sm hover:shadow-md transition-all duration-300", stat.border)}
          >
            <div>
              <p className="text-sm text-gray-500">{stat.title}</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">{stat.value}</p>
            </div>
            <div className={cn("p-3 rounded-xl", stat.bg)}>
              <stat.icon className={cn("w-6 h-6", stat.color)} />
            </div>
          </button>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Service Type Bar Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-800">Statistik Layanan BK</h3>
          </div>
          <div className="space-y-3">
            {serviceCategories.map((cat) => {
              const val = layananCount[cat] || 0;
              const maxVal = Math.max(...serviceCategories.map(c => layananCount[c] || 0), 1);
              const pct = (val / maxVal) * 100;
              return (
                <div key={cat} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">{cat}</span>
                    <span className="font-medium text-gray-800">{val}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" style={{ width: `${pct}%` }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Case Status Donut */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <PieChart className="w-5 h-5 text-rose-600" />
            <h3 className="font-semibold text-gray-800">Status Penanganan Kasus</h3>
          </div>
          {stats.totalKasus === 0 ? (
            <div className="flex items-center justify-center h-40 text-gray-400">
              Belum ada data kasus
            </div>
          ) : (
            <div className="flex items-center justify-around">
              <div className="relative w-32 h-32">
                <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                  <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#e5e7eb" strokeWidth="3" />
                  {(() => {
                    const total = stats.totalKasus;
                    const selPct = (stats.kasusSelesai / total) * 100;
                    const prosPct = (stats.kasusProses / total) * 100;
                    return (
                      <>
                        <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#10b981" strokeWidth="3" strokeDasharray={`${selPct} ${100 - selPct}`} strokeDashoffset="0" />
                        <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#f59e0b" strokeWidth="3" strokeDasharray={`${prosPct} ${100 - prosPct}`} strokeDashoffset={`${selPct}`} />
                        <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#f43f5e" strokeWidth="3" strokeDasharray={`${100 - selPct - prosPct} ${selPct + prosPct}`} strokeDashoffset={`${selPct + prosPct}`} />
                      </>
                    );
                  })()}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-gray-800">{stats.totalKasus}</span>
                  <span className="text-xs text-gray-500">Kasus</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Selesai</span>
                  <span className="font-medium text-gray-800">{stats.kasusSelesai}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Proses</span>
                  <span className="font-medium text-gray-800">{stats.kasusProses}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-rose-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Dirujuk</span>
                  <span className="font-medium text-gray-800">{stats.kasusRujuk}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-800">Aktivitas Terbaru</h3>
        </div>
        <div className="space-y-3">
          {activities.length === 0 ? (
            <p className="text-gray-400 text-center py-8">Belum ada aktivitas</p>
          ) : (
            activities.slice(0, 5).map((act, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-medium text-indigo-600">{act.type.charAt(0)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{act.title}</p>
                  <p className="text-xs text-gray-500 truncate">{act.desc}</p>
                  <p className="text-xs text-gray-400 mt-1">{formatTanggalTabel(act.time)}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  // Render Data Siswa
  const renderDataSiswa = () => {
    const filtered = siswaList.filter(s => 
      s.namaSiswa.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.nisn.includes(searchTerm) ||
      s.kelas.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Data Siswa</h2>
              <p className="text-sm text-gray-500">Total {filtered.length} siswa terdaftar</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Cari siswa..."
                  className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-48"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <label className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm hover:bg-emerald-700 transition-colors cursor-pointer">
                <Upload className="w-4 h-4" />
                Import
                <input type="file" accept=".csv,.txt" onChange={handleImportSiswa} className="hidden" />
              </label>
              <button onClick={handleExportSiswa} className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg text-sm hover:bg-amber-700 transition-colors">
                <Download className="w-4 h-4" />
                Export
              </button>
              <ExportButtons 
                onExportPDF={() => ExportPDF.exportSiswaToPDF(filtered, identitas)}
                onExportExcel={() => ExportPDF.exportSiswaToExcel(filtered, identitas)}
              />
              <button onClick={() => openModal('siswa')} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                <Plus className="w-4 h-4" />
                Tambah
              </button>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">NISN</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Nama Siswa</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Kelas</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">JK</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Agama</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Orang Tua</th>
                <th className="px-5 py-3 text-center text-xs font-semibold text-gray-500 uppercase">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((siswa) => (
                <tr key={siswa.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-4 text-sm text-gray-700 font-mono">{siswa.nisn}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm">{getGenderIcon(siswa.jk)}</span>
                      </div>
                      <span className="text-sm font-medium text-gray-800">{siswa.namaSiswa}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm">
                    <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full">{siswa.kelas}</span>
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-700">{siswa.jk === 'L' ? 'Laki-laki' : 'Perempuan'}</td>
                  <td className="px-5 py-4 text-sm text-gray-700">{siswa.agama}</td>
                  <td className="px-5 py-4 text-sm text-gray-700">{siswa.orangTua}</td>
                  <td className="px-5 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => openModal('siswa', siswa, false)} className="p-1.5 hover:bg-blue-50 rounded-lg transition-colors">
                        <Eye className="w-4 h-4 text-blue-600" />
                      </button>
                      <button onClick={() => openModal('siswa', siswa, true)} className="p-1.5 hover:bg-amber-50 rounded-lg transition-colors">
                        <Edit className="w-4 h-4 text-amber-600" />
                      </button>
                      <button onClick={() => handleDelete('siswa', siswa.id)} className="p-1.5 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  // Render Student Profile (for siswa login)
  const renderProfilSiswa = () => {
    const siswa = session?.siswaData;
    if (!siswa) return <div className="text-center py-8 text-gray-500">Data tidak ditemukan</div>;
    
    const myLayanan = layananList.filter(l => l.nisn === siswa.nisn);
    const myJadwal = jadwalList.filter(j => j.nisn === siswa.nisn);
    const myAsesmen = asesmenList.filter(a => a.nisn === siswa.nisn);
    const myKasus = kasusList.filter(k => k.nisn === siswa.nisn);

    return (
      <div className="space-y-6">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center text-4xl font-bold backdrop-blur-sm border-4 border-white/30">
              {getGenderIcon(siswa.jk)}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{siswa.namaSiswa}</h2>
              <p className="text-blue-100">NISN: {siswa.nisn}</p>
              <div className="flex gap-2 mt-2">
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm">{siswa.kelas}</span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm">{siswa.agama}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 text-center hover:shadow-md transition-shadow">
            <div className="w-12 h-12 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-2">
              <Heart className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-800">{myLayanan.length}</div>
            <div className="text-sm text-gray-500">Layanan BK</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 text-center hover:shadow-md transition-shadow">
            <div className="w-12 h-12 mx-auto bg-amber-100 rounded-full flex items-center justify-center mb-2">
              <Calendar className="w-6 h-6 text-amber-600" />
            </div>
            <div className="text-2xl font-bold text-gray-800">{myJadwal.length}</div>
            <div className="text-sm text-gray-500">Jadwal</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 text-center hover:shadow-md transition-shadow">
            <div className="w-12 h-12 mx-auto bg-emerald-100 rounded-full flex items-center justify-center mb-2">
              <ClipboardList className="w-6 h-6 text-emerald-600" />
            </div>
            <div className="text-2xl font-bold text-gray-800">{myAsesmen.length}</div>
            <div className="text-sm text-gray-500">Asesmen</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 text-center hover:shadow-md transition-shadow">
            <div className="w-12 h-12 mx-auto bg-rose-100 rounded-full flex items-center justify-center mb-2">
              <AlertTriangle className="w-6 h-6 text-rose-600" />
            </div>
            <div className="text-2xl font-bold text-gray-800">{myKasus.length}</div>
            <div className="text-sm text-gray-500">Kasus</div>
          </div>
        </div>

        {/* Info Detail */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-semibold text-gray-800 mb-4">📋 Informasi Pribadi</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-500">Nama Orang Tua</p>
              <p className="text-sm font-medium">{siswa.orangTua}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-500">No. HP</p>
              <p className="text-sm font-medium">{siswa.noHp}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 md:col-span-2">
              <p className="text-xs text-gray-500">Alamat</p>
              <p className="text-sm font-medium">{siswa.alamat}</p>
            </div>
          </div>
        </div>

        {/* Jadwal Mendatang */}
        {myJadwal.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-800 mb-4">📅 Jadwal Konseling</h3>
            <div className="space-y-3">
              {myJadwal.slice(0, 3).map((jadwal) => (
                <div key={jadwal.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{jadwal.tipeKonseling} dengan {jadwal.namaGuru}</p>
                    <p className="text-sm text-gray-500">{formatTanggalTabel(jadwal.tanggal)} • {jadwal.waktu}</p>
                  </div>
                  <span className={cn(
                    "px-3 py-1 rounded-full text-sm font-medium",
                    jadwal.statusKehadiran === 'Hadir' ? 'bg-emerald-100 text-emerald-700' :
                    jadwal.statusKehadiran === 'Tidak Hadir' ? 'bg-red-100 text-red-700' :
                    jadwal.statusKehadiran === 'Reschedule' ? 'bg-blue-100 text-blue-700' :
                    'bg-amber-100 text-amber-700'
                  )}>
                    {jadwal.statusKehadiran}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Riwayat Layanan */}
        {myLayanan.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-800 mb-4">💜 Riwayat Layanan BK</h3>
            <div className="space-y-3">
              {myLayanan.slice(0, 5).map((layanan) => (
                <div key={layanan.id} className="p-4 bg-gray-50 rounded-lg border-l-4 border-purple-500">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">{layanan.jenisLayanan}</span>
                      <p className="font-medium text-gray-800 mt-2">{layanan.topik}</p>
                      <p className="text-sm text-gray-500">{formatTanggalTabel(layanan.tanggal)}</p>
                    </div>
                  </div>
                  {layanan.hasil && (
                    <div className="mt-2 p-2 bg-emerald-50 rounded text-sm text-emerald-700">
                      <strong>Hasil:</strong> {layanan.hasil}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Render Guru BK
  const renderGuruBK = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">Data Guru BK</h2>
          <p className="text-sm text-gray-500">Total {guruList.length} guru BK terdaftar</p>
        </div>
        <div className="flex items-center gap-3">
          <ExportButtons 
            onExportPDF={() => ExportPDF.exportGuruToPDF(guruList, identitas)}
            onExportExcel={() => ExportPDF.exportGuruToExcel(guruList, identitas)}
          />
          <button onClick={() => openModal('guru')} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" />
            Tambah Guru
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {guruList.map((guru) => (
          <div key={guru.id} className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                {guru.nama.charAt(0)}
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">{guru.nama}</h3>
                <p className="text-sm text-gray-500">{guru.jabatan}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <User className="w-4 h-4" />
                <span className="font-mono text-xs">{guru.nip}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Phone className="w-4 h-4" />
                <span>{guru.noHp}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Mail className="w-4 h-4" />
                <span className="text-xs">{guru.email}</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end gap-2">
              <button onClick={() => openModal('guru', guru, true)} className="p-2 hover:bg-blue-50 rounded-lg transition-colors">
                <Edit className="w-4 h-4 text-blue-600" />
              </button>
              <button onClick={() => handleDelete('guru', guru.id)} className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                <Trash2 className="w-4 h-4 text-red-600" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Render other pages similarly...
  const renderLayananBK = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-5 border-b border-gray-100">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">Layanan BK</h2>
            <p className="text-sm text-gray-500">Total {layananList.length} layanan tercatat</p>
          </div>
          <div className="flex items-center gap-3">
            <ExportButtons 
              onExportPDF={() => ExportPDF.exportLayananToPDF(layananList, identitas)}
              onExportExcel={() => ExportPDF.exportLayananToExcel(layananList, identitas)}
            />
            <button onClick={() => openModal('layanan')} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
              <Plus className="w-4 h-4" />
              Tambah Layanan
            </button>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Tanggal</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Jenis Layanan</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Siswa</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Topik</th>
              <th className="px-5 py-3 text-center text-xs font-semibold text-gray-500 uppercase">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {layananList.map((layanan) => (
              <tr key={layanan.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-4 text-sm text-gray-700">{formatTanggalTabel(layanan.tanggal)}</td>
                <td className="px-5 py-4 text-sm">
                  <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded-full">{layanan.jenisLayanan}</span>
                </td>
                <td className="px-5 py-4">
                  <div className="text-sm">
                    <p className="font-medium text-gray-800">{layanan.namaSiswa}</p>
                    <p className="text-gray-500">{layanan.kelas}</p>
                  </div>
                </td>
                <td className="px-5 py-4 text-sm text-gray-700">{layanan.topik}</td>
                <td className="px-5 py-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button onClick={() => openModal('layanan', layanan, false)} className="p-1.5 hover:bg-blue-50 rounded-lg transition-colors">
                      <Eye className="w-4 h-4 text-blue-600" />
                    </button>
                    <button onClick={() => handleDelete('layanan', layanan.id)} className="p-1.5 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // Get item display info based on type
  const getItemDisplayInfo = (type: string, item: any) => {
    switch (type) {
      case 'kelas':
        return {
          title: item.namaKelas,
          subtitle: `Wali: ${item.waliKelas}`,
          icon: <School className="w-5 h-5" />,
          iconBg: 'bg-emerald-100 text-emerald-600',
          badge: item.tingkat,
          badgeBg: 'bg-emerald-100 text-emerald-700'
        };
      case 'asesmen':
        return {
          title: item.namaSiswa,
          subtitle: `${item.kelas} • ${formatTanggalTabel(item.tanggal)}`,
          icon: <ClipboardList className="w-5 h-5" />,
          iconBg: 'bg-indigo-100 text-indigo-600',
          badge: item.jenisAsesmen,
          badgeBg: 'bg-indigo-100 text-indigo-700'
        };
      case 'surat':
        return {
          title: item.namaSiswa,
          subtitle: item.nomorSurat,
          icon: <FileText className="w-5 h-5" />,
          iconBg: 'bg-green-100 text-green-600',
          badge: item.jenisSurat,
          badgeBg: 'bg-green-100 text-green-700'
        };
      case 'jadwal':
        return {
          title: item.namaSiswa,
          subtitle: `${item.waktu} • ${item.namaGuru}`,
          icon: <Calendar className="w-5 h-5" />,
          iconBg: 'bg-amber-100 text-amber-600',
          badge: item.statusKehadiran,
          badgeBg: item.statusKehadiran === 'Hadir' ? 'bg-emerald-100 text-emerald-700' :
                  item.statusKehadiran === 'Tidak Hadir' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
        };
      case 'kasus':
        return {
          title: item.namaSiswa,
          subtitle: item.deskripsiKasus?.substring(0, 50) + '...',
          icon: <BookOpen className="w-5 h-5" />,
          iconBg: 'bg-rose-100 text-rose-600',
          badge: `${item.jenisKasus} • ${item.status}`,
          badgeBg: item.status === 'Selesai' ? 'bg-emerald-100 text-emerald-700' :
                  item.status === 'Dirujuk' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
        };
      case 'homevisit':
        return {
          title: item.namaSiswa,
          subtitle: `${item.petugas} • ${formatTanggalTabel(item.tanggalKunjungan)}`,
          icon: <Home className="w-5 h-5" />,
          iconBg: 'bg-purple-100 text-purple-600',
          badge: item.kelas,
          badgeBg: 'bg-purple-100 text-purple-700'
        };
      default:
        return {
          title: item.namaSiswa || item.nama || 'Data',
          subtitle: item.kelas || '',
          icon: <FileText className="w-5 h-5" />,
          iconBg: 'bg-gray-100 text-gray-600',
          badge: '',
          badgeBg: 'bg-gray-100 text-gray-700'
        };
    }
  };

  // Generic list render for other modules
  const renderGenericList = (title: string, list: any[], _columns: string[], type: string, exportPDF?: () => void, exportExcel?: () => void, readOnly: boolean = false) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
            <p className="text-sm text-gray-500">Total {list.length} data</p>
          </div>
          <div className="flex items-center gap-3">
            {exportPDF && exportExcel && (
              <ExportButtons onExportPDF={exportPDF} onExportExcel={exportExcel} />
            )}
            {!readOnly && (
              <button onClick={() => openModal(type)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                <Plus className="w-4 h-4" />
                Tambah Baru
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        {list.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <FileText className="w-8 h-8" />
            </div>
            <p>Belum ada data {title.toLowerCase()}</p>
            <button onClick={() => openModal(type)} className="mt-4 text-blue-600 hover:underline text-sm">
              + Tambah Data Sekarang
            </button>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">No</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Data</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Keterangan</th>
                {!readOnly && <th className="px-5 py-3 text-center text-xs font-semibold text-gray-500 uppercase">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {list.map((item, idx) => {
                const info = getItemDisplayInfo(type, item);
                return (
                  <tr key={item.id || idx} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4 text-sm text-gray-500">{idx + 1}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", info.iconBg)}>
                          {info.icon}
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{info.title}</p>
                          <p className="text-sm text-gray-500">{info.subtitle}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      {info.badge && (
                        <span className={cn("px-2 py-1 rounded-full text-xs font-medium", info.badgeBg)}>
                          {info.badge}
                        </span>
                      )}
                    </td>
                    {!readOnly && (
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button onClick={() => openModal(type, item, false)} className="p-1.5 hover:bg-blue-50 rounded-lg transition-colors" title="Lihat Detail">
                            <Eye className="w-4 h-4 text-blue-600" />
                          </button>
                          <button onClick={() => openModal(type, item, true)} className="p-1.5 hover:bg-amber-50 rounded-lg transition-colors" title="Edit">
                            <Edit className="w-4 h-4 text-amber-600" />
                          </button>
                          <button onClick={() => handleDelete(type, item.id)} className="p-1.5 hover:bg-red-50 rounded-lg transition-colors" title="Hapus">
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );

  // Cetak Kartu state
  const [selectedKartuSiswa, setSelectedKartuSiswa] = useState<string[]>([]);

  // Cetak Kartu page
  const renderCetakKartu = () => {
    const handlePrintAll = () => {
      const siswaToPrint = siswaList.filter(s => selectedKartuSiswa.includes(s.nisn));
      if (siswaToPrint.length === 0) {
        showToast('Pilih minimal satu siswa', 'error');
        return;
      }

      // Generate kartu untuk setiap siswa
      const kartuHtml = siswaToPrint.map(siswa => `
        <div class="card">
          <div class="card-header">
            ${identitas.logoUrl ? `<img src="${identitas.logoUrl}" class="logo" />` : '<div class="logo-placeholder">🏫</div>'}
            <div class="school-info">
              <div class="school-name">${identitas.namaSekolah}</div>
              <div class="card-title">KARTU PELAJAR</div>
            </div>
          </div>
          <div class="card-body">
            <div class="photo">
              <span>${siswa.jk === 'L' ? '👨' : '👩'}</span>
            </div>
            <div class="info">
              <div class="info-row"><span class="label">NISN</span><span class="value">: ${siswa.nisn}</span></div>
              <div class="info-row"><span class="label">Nama</span><span class="value">: ${siswa.namaSiswa}</span></div>
              <div class="info-row"><span class="label">Kelas</span><span class="value">: ${siswa.kelas}</span></div>
              <div class="info-row"><span class="label">Agama</span><span class="value">: ${siswa.agama}</span></div>
            </div>
          </div>
          <div class="card-footer">
            <div class="barcode">${siswa.nisn}</div>
            <div class="address">${identitas.alamat.substring(0, 30)}...</div>
          </div>
        </div>
      `).join('');

      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>Cetak Kartu Siswa - ${identitas.namaSekolah}</title>
            <style>
              @page { size: landscape; margin: 10mm; }
              body { font-family: Arial, sans-serif; margin: 0; padding: 10px; }
              .cards-container { display: flex; flex-wrap: wrap; gap: 15px; justify-content: flex-start; }
              .card {
                width: 3.5in; height: 2.25in;
                border: 2px solid #1e40af; border-radius: 8px;
                padding: 10px; background: linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%);
                position: relative; overflow: hidden; page-break-inside: avoid;
              }
              .card-header { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
              .logo { width: 35px; height: 35px; object-fit: contain; }
              .logo-placeholder { width: 35px; height: 35px; background: #1e40af; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 16px; }
              .school-name { font-size: 10px; font-weight: bold; color: #1e40af; }
              .card-title { font-size: 8px; color: #64748b; }
              .card-body { display: flex; gap: 8px; }
              .photo {
                width: 55px; height: 65px; border: 1px solid #cbd5e1; border-radius: 4px;
                background: white; display: flex; align-items: center; justify-content: center;
                font-size: 24px;
              }
              .info { flex: 1; }
              .info-row { display: flex; gap: 2px; margin-bottom: 2px; font-size: 9px; }
              .label { color: #64748b; min-width: 40px; }
              .value { font-weight: 500; color: #1e293b; }
              .card-footer { position: absolute; bottom: 6px; left: 10px; right: 10px; display: flex; justify-content: space-between; }
              .barcode { font-family: monospace; font-size: 7px; color: #94a3b8; }
              .address { font-size: 6px; color: #94a3b8; text-align: right; }
            </style>
          </head>
          <body>
            <div class="cards-container">
              ${kartuHtml}
            </div>
          </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
      }
      showToast(`${siswaToPrint.length} kartu siap dicetak`);
    };

    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Cetak Kartu Siswa</h2>
              <p className="text-sm text-gray-500">{selectedKartuSiswa.length} dari {siswaList.length} siswa dipilih</p>
            </div>
            <button 
              onClick={handlePrintAll}
              disabled={selectedKartuSiswa.length === 0}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Printer className="w-4 h-4" />
              Cetak {selectedKartuSiswa.length} Kartu
            </button>
          </div>
        </div>

        {/* Preview Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-semibold text-gray-800 mb-4">👁️ Preview Kartu Pelajar</h3>
          <div className="bg-gray-100 p-6 rounded-xl flex justify-center">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 border-2 border-blue-600 rounded-lg p-4 w-80 h-48">
              <div className="flex items-center gap-3 mb-3">
                {identitas.logoUrl ? (
                  <img src={identitas.logoUrl} alt="Logo" className="w-10 h-10 object-contain" />
                ) : (
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white text-lg">🏫</div>
                )}
                <div>
                  <p className="text-xs font-bold text-blue-800">{identitas.namaSekolah}</p>
                  <p className="text-[10px] text-blue-600">KARTU PELAJAR</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-14 h-16 bg-white border border-gray-300 rounded flex items-center justify-center text-2xl">
                  👨
                </div>
                <div className="flex-1 text-[10px] space-y-1">
                  <div className="flex"><span className="w-12 text-gray-500">NISN</span><span className="font-medium">: 0098234121</span></div>
                  <div className="flex"><span className="w-12 text-gray-500">Nama</span><span className="font-medium">: Ahmad Rifai</span></div>
                  <div className="flex"><span className="w-12 text-gray-500">Kelas</span><span className="font-medium">: IX-A</span></div>
                  <div className="flex"><span className="w-12 text-gray-500">Agama</span><span className="font-medium">: Islam</span></div>
                </div>
              </div>
              <div className="flex justify-between mt-2 text-[8px] text-gray-400">
                <span>0098234121</span>
                <span>{identitas.alamat.substring(0, 25)}...</span>
              </div>
            </div>
          </div>
        </div>

        {/* Siswa Selection */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">📋 Pilih Siswa</h3>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedKartuSiswa.length === siswaList.length}
                  onChange={(e) => setSelectedKartuSiswa(e.target.checked ? siswaList.map(s => s.nisn) : [])}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-sm font-medium text-gray-600">Pilih Semua ({siswaList.length})</span>
              </label>
            </div>
          </div>
          <div className="p-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {siswaList.map((siswa) => (
                <label
                  key={siswa.nisn}
                  className={cn(
                    "flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-all",
                    selectedKartuSiswa.includes(siswa.nisn) 
                      ? "border-blue-500 bg-blue-50 shadow-sm" 
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  )}
                >
                  <input
                    type="checkbox"
                    checked={selectedKartuSiswa.includes(siswa.nisn)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedKartuSiswa([...selectedKartuSiswa, siswa.nisn]);
                      } else {
                        setSelectedKartuSiswa(selectedKartuSiswa.filter(n => n !== siswa.nisn));
                      }
                    }}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center",
                    selectedKartuSiswa.includes(siswa.nisn) ? "bg-blue-200" : "bg-gray-100"
                  )}>
                    <span className="text-lg">{getGenderIcon(siswa.jk)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{siswa.namaSiswa}</p>
                    <p className="text-xs text-gray-500">{siswa.nisn} | {siswa.kelas}</p>
                  </div>
                  {selectedKartuSiswa.includes(siswa.nisn) && (
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                  )}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Pengaturan page
  const renderPengaturan = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-800">Pengaturan Sistem</h2>
        <p className="text-sm text-gray-500">Konfigurasi identitas sekolah dan pengaturan aplikasi</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-6">
          <School className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-gray-800">Identitas Sekolah</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: 'Nama Sekolah', key: 'namaSekolah' },
            { label: 'NPSN', key: 'npsn' },
            { label: 'Telepon', key: 'telepon' },
            { label: 'Email', key: 'email' },
            { label: 'Kepala Sekolah', key: 'kepalaSekolah' },
            { label: 'NIP Kepsek', key: 'nipKepalaSekolah' },
            { label: 'Tempat TTD', key: 'tempatTandaTangan' },
            { label: 'Password Admin', key: 'adminPassword' },
          ].map((field) => (
            <div key={field.key}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
              <input
                type="text"
                value={(identitas as any)[field.key] || ''}
                onChange={(e) => setIdentitas({ ...identitas, [field.key]: e.target.value })}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Alamat Lengkap</label>
            <textarea
              value={identitas.alamat}
              onChange={(e) => setIdentitas({ ...identitas, alamat: e.target.value })}
              rows={2}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <button
            onClick={() => {
              DB.saveIdentitas(identitas);
              showToast('Identitas berhasil disimpan');
            }}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors"
          >
            Simpan Identitas
          </button>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-6 text-white">
        <h3 className="font-semibold mb-2">Tentang Aplikasi</h3>
        <p className="text-blue-100 text-sm">Layanan BK Satu Data v1.0.0 - Sistem Manajemen Bimbingan & Konseling</p>
      </div>

      {/* Backup & Restore */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-6">
          <Database className="w-5 h-5 text-amber-600" />
          <h3 className="font-semibold text-gray-800">Backup & Restore Data</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-medium text-gray-800 mb-2">Backup Data</h4>
            <p className="text-sm text-gray-500 mb-4">Simpan semua data ke file untuk backup</p>
            <button 
              onClick={handleBackupData}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download Backup
            </button>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-medium text-gray-800 mb-2">Restore Data</h4>
            <p className="text-sm text-gray-500 mb-4">Pulihkan data dari file backup</p>
            <label className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors cursor-pointer">
              <Upload className="w-4 h-4" />
              Upload Backup
              <input type="file" accept=".json" onChange={handleRestoreData} className="hidden" />
            </label>
          </div>
        </div>
        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-700">
            ⚠️ <strong>Peringatan:</strong> Restore akan menimpa semua data yang ada. Pastikan Anda sudah melakukan backup terlebih dahulu.
          </p>
        </div>
      </div>

      {/* Logo & Kop Surat */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-6">
          <CreditCard className="w-5 h-5 text-purple-600" />
          <h3 className="font-semibold text-gray-800">Logo & Kop Surat</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Logo Sekolah */}
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-blue-400 transition-colors">
            <h4 className="font-medium text-gray-700 mb-4">Logo Sekolah</h4>
            {identitas.logoUrl ? (
              <div className="mb-4">
                <img 
                  src={identitas.logoUrl} 
                  alt="Logo Sekolah" 
                  className="w-32 h-32 object-contain mx-auto border rounded-lg"
                />
              </div>
            ) : (
              <div className="w-32 h-32 mx-auto bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                <School className="w-12 h-12 text-gray-400" />
              </div>
            )}
            <label className="cursor-pointer">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                <Upload className="w-4 h-4" />
                {identitas.logoUrl ? 'Ganti Logo' : 'Upload Logo'}
              </div>
              <input 
                type="file" 
                accept="image/*" 
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      const base64 = event.target?.result as string;
                      setIdentitas({ ...identitas, logoUrl: base64 });
                      DB.saveIdentitas({ ...identitas, logoUrl: base64 });
                      showToast('Logo berhasil diupload');
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />
            </label>
            {identitas.logoUrl && (
              <button 
                onClick={() => {
                  if (confirm('Hapus logo?')) {
                    setIdentitas({ ...identitas, logoUrl: '' });
                    DB.saveIdentitas({ ...identitas, logoUrl: '' });
                    showToast('Logo berhasil dihapus');
                  }
                }}
                className="ml-2 px-4 py-2 bg-red-100 text-red-600 rounded-lg text-sm hover:bg-red-200 transition-colors"
              >
                Hapus
              </button>
            )}
            <p className="text-xs text-gray-500 mt-2">Format: JPG, PNG, SVG (Maks 2MB)</p>
          </div>

          {/* Kop Surat */}
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-blue-400 transition-colors">
            <h4 className="font-medium text-gray-700 mb-4">Gambar Kop Surat</h4>
            {identitas.kopSuratUrl ? (
              <div className="mb-4">
                <img 
                  src={identitas.kopSuratUrl} 
                  alt="Kop Surat" 
                  className="w-full h-32 object-contain mx-auto border rounded-lg"
                />
              </div>
            ) : (
              <div className="w-full h-32 mx-auto bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-12 h-12 text-gray-400" />
              </div>
            )}
            <label className="cursor-pointer">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm hover:bg-emerald-700 transition-colors">
                <Upload className="w-4 h-4" />
                {identitas.kopSuratUrl ? 'Ganti Kop Surat' : 'Upload Kop Surat'}
              </div>
              <input 
                type="file" 
                accept="image/*" 
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      const base64 = event.target?.result as string;
                      setIdentitas({ ...identitas, kopSuratUrl: base64 });
                      DB.saveIdentitas({ ...identitas, kopSuratUrl: base64 });
                      showToast('Kop surat berhasil diupload');
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />
            </label>
            {identitas.kopSuratUrl && (
              <button 
                onClick={() => {
                  if (confirm('Hapus kop surat?')) {
                    setIdentitas({ ...identitas, kopSuratUrl: '' });
                    DB.saveIdentitas({ ...identitas, kopSuratUrl: '' });
                    showToast('Kop surat berhasil dihapus');
                  }
                }}
                className="ml-2 px-4 py-2 bg-red-100 text-red-600 rounded-lg text-sm hover:bg-red-200 transition-colors"
              >
                Hapus
              </button>
            )}
            <p className="text-xs text-gray-500 mt-2">Format: JPG, PNG, SVG (Maks 2MB)</p>
          </div>
        </div>

        {/* Preview */}
        <div className="mt-6 p-4 bg-gray-50 rounded-xl">
          <h4 className="font-medium text-gray-700 mb-3">Preview Kop Surat:</h4>
          <div className="bg-white border-2 border-gray-800 p-4">
            <div className="flex items-center justify-center gap-4">
              {identitas.logoUrl && (
                <img src={identitas.logoUrl} alt="Logo" className="w-16 h-16 object-contain" />
              )}
              <div className="text-center">
                <h2 className="text-lg font-bold">{identitas.namaSekolah}</h2>
                <p className="text-sm">{identitas.alamat}</p>
                <p className="text-xs">Telp: {identitas.telepon} | Email: {identitas.email}</p>
              </div>
            </div>
            <div className="border-t-2 border-gray-800 mt-3 pt-2">
              <p className="text-center text-sm font-medium">KOP SURAT RESMI</p>
            </div>
          </div>
        </div>
      </div>

      {/* Statistik Data */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-800">Statistik Data</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Siswa', value: siswaList.length, color: 'bg-blue-500' },
            { label: 'Guru BK', value: guruList.length, color: 'bg-emerald-500' },
            { label: 'Kelas', value: kelasList.length, color: 'bg-purple-500' },
            { label: 'Layanan', value: layananList.length, color: 'bg-amber-500' },
          ].map((stat, i) => (
            <div key={i} className="text-center p-4 bg-gray-50 rounded-lg">
              <div className={cn("w-10 h-10 mx-auto rounded-full flex items-center justify-center text-white font-bold", stat.color)}>
                {stat.value}
              </div>
              <p className="text-sm text-gray-600 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Render Kalender Kegiatan BK
  const renderKalender = () => {
    const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    
    const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
    const lastDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
    const startingDay = firstDay.getDay();
    const daysInMonth = lastDay.getDate();
    
    const calendarDays = [];
    for (let i = 0; i < startingDay; i++) {
      calendarDays.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      calendarDays.push(i);
    }
    
    const getSchedulesForDate = (day: number) => {
      const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      return jadwalList.filter(j => j.tanggal === dateStr);
    };
    
    const prevMonth = () => {
      setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
    };
    
    const nextMonth = () => {
      setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
    };

    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-800">📅 Kalender Kegiatan BK</h2>
            <div className="flex items-center gap-4">
              <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-lg">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="font-semibold text-gray-800">{monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}</span>
              <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-lg">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {dayNames.map(day => (
              <div key={day} className="p-2 text-center text-sm font-medium text-gray-500 bg-gray-50 rounded">
                {day}
              </div>
            ))}
            {calendarDays.map((day, idx) => {
              if (day === null) {
                return <div key={`empty-${idx}`} className="p-2 min-h-[80px]"></div>;
              }
              
              const dateSchedules = getSchedulesForDate(day);
              const isToday = new Date().getDate() === day && new Date().getMonth() === currentMonth.getMonth();
              
              return (
                <div 
                  key={day} 
                  className={cn(
                    "p-2 min-h-[80px] border rounded-lg",
                    isToday ? "bg-blue-50 border-blue-300" : "border-gray-100 hover:bg-gray-50"
                  )}
                >
                  <span className={cn(
                    "text-sm font-medium",
                    isToday ? "text-blue-600" : "text-gray-700"
                  )}>
                    {day}
                  </span>
                  {dateSchedules.length > 0 && (
                    <div className="mt-1 space-y-1">
                      {dateSchedules.slice(0, 2).map(sched => (
                        <div key={sched.id} className="text-xs p-1 bg-blue-100 text-blue-700 rounded truncate">
                          {sched.namaSiswa}
                        </div>
                      ))}
                      {dateSchedules.length > 2 && (
                        <div className="text-xs text-gray-500">+{dateSchedules.length - 2} lagi</div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Jadwal Hari Ini */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-semibold text-gray-800 mb-4">📋 Jadwal Hari Ini</h3>
          {jadwalList.filter(j => j.tanggal === new Date().toISOString().split('T')[0]).length === 0 ? (
            <p className="text-gray-400 text-center py-4">Tidak ada jadwal hari ini</p>
          ) : (
            <div className="space-y-3">
              {jadwalList.filter(j => j.tanggal === new Date().toISOString().split('T')[0]).map(jadwal => (
                <div key={jadwal.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-600">{jadwal.waktu.split(' - ')[0]}</div>
                  </div>
                  <div className="w-px h-12 bg-gray-300"></div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{jadwal.namaSiswa} ({jadwal.kelas})</p>
                    <p className="text-sm text-gray-500">{jadwal.tipeKonseling} • {jadwal.namaGuru}</p>
                  </div>
                  <span className={cn(
                    "px-3 py-1 rounded-full text-sm font-medium",
                    jadwal.statusKehadiran === 'Hadir' ? 'bg-emerald-100 text-emerald-700' :
                    jadwal.statusKehadiran === 'Tidak Hadir' ? 'bg-red-100 text-red-700' :
                    'bg-amber-100 text-amber-700'
                  )}>
                    {jadwal.statusKehadiran}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };



  // Handle asesmen submission
  const handleAsesmenSubmit = (jenis: string, hasil: string, detailSkor: string) => {
    if (session?.siswaData) {
      DB.addAsesmen({
        tanggal: new Date().toISOString().split('T')[0],
        nisn: session.siswaData.nisn,
        namaSiswa: session.siswaData.namaSiswa,
        kelas: session.siswaData.kelas,
        jenisAsesmen: jenis as any,
        hasil,
        detailSkor
      });
      refreshData();
      showToast('Asesmen berhasil disimpan!', 'success');
    }
  };

  // Render Content based on current tab
  const renderContent = () => {
    // Siswa views
    if (session?.role === 'siswa') {
      switch (currentTab) {
        case 'profil': return renderProfilSiswa();
        case 'jadwal-saya': return renderGenericList('Jadwal Konseling Saya', jadwalList.filter(j => j.nisn === session.siswaData?.nisn), [], 'jadwal', undefined, undefined, true);
        case 'layanan-saya': return renderGenericList('Layanan BK Saya', layananList.filter(l => l.nisn === session.siswaData?.nisn), [], 'layanan', undefined, undefined, true);
        case 'asesmen-saya': return renderGenericList('Hasil Asesmen Saya', asesmenList.filter(a => a.nisn === session.siswaData?.nisn), [], 'asesmen', undefined, undefined, true);
        case 'cek-masalah': 
          return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">Daftar Cek Masalah</h2>
                  <p className="text-sm text-gray-500">Isi checklist ini untuk membantu konselor memahami kondisi Anda</p>
                </div>
              </div>
              {session.siswaData && (
                <DaftarCekMasalah 
                  siswa={session.siswaData} 
                  onSubmit={(hasil, detail) => handleAsesmenSubmit('Daftar Cek Masalah', hasil, detail)}
                />
              )}
            </div>
          );
        case 'gaya-belajar': 
          return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Brain className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">Tes Gaya Belajar</h2>
                  <p className="text-sm text-gray-500">Temukan gaya belajar yang paling cocok untuk Anda</p>
                </div>
              </div>
              {session.siswaData && (
                <TesGayaBelajar 
                  siswa={session.siswaData} 
                  onSubmit={(hasil, detail) => handleAsesmenSubmit('Tes Gaya Belajar', hasil, detail)}
                />
              )}
            </div>
          );
        case 'minat-bakat': 
          return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">Tes Minat Bakat</h2>
                  <p className="text-sm text-gray-500">Kenali minat dan bakat Anda untuk masa depan yang lebih baik</p>
                </div>
              </div>
              {session.siswaData && (
                <TesMinatBakat 
                  siswa={session.siswaData} 
                  onSubmit={(hasil, detail) => handleAsesmenSubmit('Tes Minat Bakat', hasil, detail)}
                />
              )}
            </div>
          );
        default: return renderProfilSiswa();
      }
    } else {
      // Admin views
      switch (currentTab) {
        case 'dashboard': return renderDashboard();
        case 'kalender': return renderKalender();
        case 'siswa': return renderDataSiswa();
        case 'guru': return renderGuruBK();
        case 'kelas': return renderGenericList('Data Kelas', kelasList, [], 'kelas', 
          () => ExportPDF.exportKelasToPDF(kelasList, identitas), 
          () => ExportPDF.exportKelasToExcel(kelasList, identitas));
        case 'layanan': return renderLayananBK();
        case 'asesmen': return renderGenericList('Asesmen Siswa', asesmenList, [], 'asesmen',
          () => ExportPDF.exportAsesmenToPDF(asesmenList, identitas),
          () => ExportPDF.exportAsesmenToExcel(asesmenList, identitas));
        case 'asesmen-dcm': 
          return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold mb-6">Hasil Daftar Cek Masalah</h2>
              <AsesmenResultViewer data={asesmenList.filter(a => a.jenisAsesmen === 'Daftar Cek Masalah')} siswaList={siswaList} kelasList={kelasList} jenis="Daftar Cek Masalah" />
            </div>
          );
        case 'asesmen-vak': 
          return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold mb-6">Hasil Tes Gaya Belajar</h2>
              <AsesmenResultViewer data={asesmenList.filter(a => a.jenisAsesmen === 'Tes Gaya Belajar')} siswaList={siswaList} kelasList={kelasList} jenis="Tes Gaya Belajar" />
            </div>
          );
        case 'asesmen-riasec': 
          return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold mb-6">Hasil Tes Minat Bakat</h2>
              <AsesmenResultViewer data={asesmenList.filter(a => a.jenisAsesmen === 'Tes Minat Bakat')} siswaList={siswaList} kelasList={kelasList} jenis="Tes Minat Bakat" />
            </div>
          );
        case 'catatan-anekdotal': return <CatatanAnekdotComponent />;
        case 'surat': return renderGenericList('Surat BK', suratList, [], 'surat',
          () => ExportPDF.exportSuratToPDF(suratList, identitas),
          () => ExportPDF.exportSuratToExcel(suratList, identitas));
        case 'jadwal': return renderGenericList('Jadwal Konseling', jadwalList, [], 'jadwal',
          () => ExportPDF.exportJadwalToPDF(jadwalList, identitas),
          () => ExportPDF.exportJadwalToExcel(jadwalList, identitas));
        case 'kasus': return renderGenericList('Buku Kasus', kasusList, [], 'kasus',
          () => ExportPDF.exportKasusToPDF(kasusList, identitas),
          () => ExportPDF.exportKasusToExcel(kasusList, identitas));
        case 'homevisit': return renderGenericList('Home Visit', homeVisitList, [], 'homevisit',
          () => ExportPDF.exportHomeVisitToPDF(homeVisitList, identitas),
          () => ExportPDF.exportHomeVisitToExcel(homeVisitList, identitas));
        case 'cetak': return renderCetakKartu();
        case 'pengaturan': return renderPengaturan();
        default: return renderDashboard();
      }
    }
  };

  // Modal Form
  const renderModalForm = () => {
    if (!modalOpen) return null;
    const title = modalType.charAt(0).toUpperCase() + modalType.slice(1);

    return (
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={`${editMode ? 'Edit' : 'Tambah'} ${title}`}>
        <div className="space-y-4">
          {modalType === 'siswa' && (
            <>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">NISN *</label>
                <input type="text" value={formData.nisn || ''} onChange={(e) => setFormData({ ...formData, nisn: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Nama Siswa *</label>
                <input type="text" value={formData.namaSiswa || ''} onChange={(e) => setFormData({ ...formData, namaSiswa: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Kelas *</label>
                  <select value={formData.kelas || ''} onChange={(e) => setFormData({ ...formData, kelas: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    {kelasList.map(k => <option key={k.id} value={k.namaKelas}>{k.namaKelas}</option>)}
                  </select></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Jenis Kelamin *</label>
                  <select value={formData.jk || 'L'} onChange={(e) => setFormData({ ...formData, jk: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="L">Laki-laki</option><option value="P">Perempuan</option>
                  </select></div>
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Agama</label>
                <select value={formData.agama || 'Islam'} onChange={(e) => setFormData({ ...formData, agama: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Islam</option><option>Kristen</option><option>Katolik</option><option>Hindu</option><option>Buddha</option>
                </select></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Nama Orang Tua</label>
                <input type="text" value={formData.orangTua || ''} onChange={(e) => setFormData({ ...formData, orangTua: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
                <textarea value={formData.alamat || ''} onChange={(e) => setFormData({ ...formData, alamat: e.target.value })} rows={2} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">No. HP</label>
                <input type="text" value={formData.noHp || ''} onChange={(e) => setFormData({ ...formData, noHp: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
            </>
          )}

          {modalType === 'guru' && (
            <>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">NIP *</label>
                <input type="text" value={formData.nip || ''} onChange={(e) => setFormData({ ...formData, nip: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Nama *</label>
                <input type="text" value={formData.nama || ''} onChange={(e) => setFormData({ ...formData, nama: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1">JK</label>
                  <select value={formData.jk || 'L'} onChange={(e) => setFormData({ ...formData, jk: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="L">Laki-laki</option><option value="P">Perempuan</option>
                  </select></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Jabatan</label>
                  <input type="text" value={formData.jabatan || ''} onChange={(e) => setFormData({ ...formData, jabatan: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">No. HP</label>
                <input type="text" value={formData.noHp || ''} onChange={(e) => setFormData({ ...formData, noHp: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" value={formData.email || ''} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
            </>
          )}

          {modalType === 'layanan' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Tanggal *</label>
                  <input type="date" value={formData.tanggal || ''} onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Jenis Layanan *</label>
                  <select value={formData.jenisLayanan || 'Konseling Individual'} onChange={(e) => setFormData({ ...formData, jenisLayanan: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Klasikal</option><option>Bimbingan Belajar</option><option>Bimbingan Pribadi</option><option>Bimbingan Sosial</option><option>Bimbingan Karier</option><option>Konseling Individual</option><option>Konseling Kelompok</option>
                  </select></div>
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Siswa *</label>
                <select value={formData.nisn || ''} onChange={(e) => handleSiswaSelect(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Pilih Siswa</option>
                  {siswaList.map(s => <option key={s.nisn} value={s.nisn}>{s.namaSiswa} ({s.kelas})</option>)}
                </select></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Topik</label>
                <input type="text" value={formData.topik || ''} onChange={(e) => setFormData({ ...formData, topik: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Uraian *</label>
                <textarea value={formData.uraian || ''} onChange={(e) => setFormData({ ...formData, uraian: e.target.value })} rows={3} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Hasil</label>
                <textarea value={formData.hasil || ''} onChange={(e) => setFormData({ ...formData, hasil: e.target.value })} rows={2} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
            </>
          )}

          {modalType === 'jadwal' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Tanggal *</label>
                  <input type="date" value={formData.tanggal || ''} onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Waktu *</label>
                  <input type="text" value={formData.waktu || ''} onChange={(e) => setFormData({ ...formData, waktu: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Siswa *</label>
                <select value={formData.nisn || ''} onChange={(e) => handleSiswaSelect(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Pilih Siswa</option>
                  {siswaList.map(s => <option key={s.nisn} value={s.nisn}>{s.namaSiswa}</option>)}
                </select></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select value={formData.statusKehadiran || 'Menunggu'} onChange={(e) => setFormData({ ...formData, statusKehadiran: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Menunggu</option><option>Hadir</option><option>Tidak Hadir</option><option>Reschedule</option>
                </select></div>
            </>
          )}

          {modalType === 'kasus' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Tanggal *</label>
                  <input type="date" value={formData.tanggal || ''} onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Jenis Kasus *</label>
                  <select value={formData.jenisKasus || 'Ringan'} onChange={(e) => setFormData({ ...formData, jenisKasus: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Ringan</option><option>Sedang</option><option>Berat</option>
                  </select></div>
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Siswa *</label>
                <select value={formData.nisn || ''} onChange={(e) => handleSiswaSelect(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Pilih Siswa</option>
                  {siswaList.map(s => <option key={s.nisn} value={s.nisn}>{s.namaSiswa}</option>)}
                </select></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Status *</label>
                <select value={formData.status || 'Dalam Proses'} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Dalam Proses</option><option>Selesai</option><option>Dirujuk</option>
                </select></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi *</label>
                <textarea value={formData.deskripsiKasus || ''} onChange={(e) => setFormData({ ...formData, deskripsiKasus: e.target.value })} rows={3} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Tindak Lanjut *</label>
                <textarea value={formData.tindakLanjut || ''} onChange={(e) => setFormData({ ...formData, tindakLanjut: e.target.value })} rows={2} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
            </>
          )}

          {/* Kelas Form */}
          {modalType === 'kelas' && (
            <>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Nama Kelas *</label>
                <input type="text" value={formData.namaKelas || ''} onChange={(e) => setFormData({ ...formData, namaKelas: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Contoh: VII-A" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Tingkat *</label>
                <select value={formData.tingkat || 'VII'} onChange={(e) => setFormData({ ...formData, tingkat: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>VII</option><option>VIII</option><option>IX</option>
                </select></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Wali Kelas *</label>
                <input type="text" value={formData.waliKelas || ''} onChange={(e) => setFormData({ ...formData, waliKelas: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
            </>
          )}

          {/* Asesmen Form */}
          {modalType === 'asesmen' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Tanggal *</label>
                  <input type="date" value={formData.tanggal || ''} onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Jenis Asesmen *</label>
                  <select value={formData.jenisAsesmen || 'Tes Gaya Belajar'} onChange={(e) => setFormData({ ...formData, jenisAsesmen: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Daftar Cek Masalah</option><option>Tes Gaya Belajar</option><option>Tes Minat Bakat</option>
                  </select></div>
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Siswa *</label>
                <select value={formData.nisn || ''} onChange={(e) => handleSiswaSelect(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Pilih Siswa</option>
                  {siswaList.map(s => <option key={s.nisn} value={s.nisn}>{s.namaSiswa} ({s.kelas})</option>)}
                </select></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Hasil Asesmen *</label>
                <textarea value={formData.hasil || ''} onChange={(e) => setFormData({ ...formData, hasil: e.target.value })} rows={4} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Masukkan hasil asesmen..." /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Detail Skor (Opsional)</label>
                <textarea value={formData.detailSkor || ''} onChange={(e) => setFormData({ ...formData, detailSkor: e.target.value })} rows={3} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Detail skor atau penjelasan tambahan..." /></div>
            </>
          )}

          {/* Surat Form */}
          {modalType === 'surat' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Nomor Surat *</label>
                  <input type="text" value={formData.nomorSurat || ''} onChange={(e) => setFormData({ ...formData, nomorSurat: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Contoh: 001/SMPN4-FK/BK/I/2024" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Tanggal *</label>
                  <input type="date" value={formData.tanggal || ''} onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Jenis Surat *</label>
                <select value={formData.jenisSurat || 'Surat Panggilan Siswa'} onChange={(e) => setFormData({ ...formData, jenisSurat: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Surat Panggilan Siswa</option><option>Surat Pernyataan</option><option>Surat Keterangan</option>
                </select></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Siswa *</label>
                <select value={formData.nisn || ''} onChange={(e) => handleSiswaSelect(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Pilih Siswa</option>
                  {siswaList.map(s => <option key={s.nisn} value={s.nisn}>{s.namaSiswa} ({s.kelas})</option>)}
                </select></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Detail / Isi Surat *</label>
                <textarea value={formData.detail || ''} onChange={(e) => setFormData({ ...formData, detail: e.target.value })} rows={4} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Masukkan detail atau isi surat..." /></div>
            </>
          )}

          {/* Home Visit Form */}
          {modalType === 'homevisit' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Kunjungan *</label>
                  <input type="date" value={formData.tanggalKunjungan || ''} onChange={(e) => setFormData({ ...formData, tanggalKunjungan: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Siswa *</label>
                  <select value={formData.nisn || ''} onChange={(e) => handleSiswaSelect(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Pilih Siswa</option>
                    {siswaList.map(s => <option key={s.nisn} value={s.nisn}>{s.namaSiswa} ({s.kelas})</option>)}
                  </select></div>
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Petugas *</label>
                <input type="text" value={formData.petugas || ''} onChange={(e) => setFormData({ ...formData, petugas: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Tujuan Kunjungan *</label>
                <textarea value={formData.tujuanKunjungan || ''} onChange={(e) => setFormData({ ...formData, tujuanKunjungan: e.target.value })} rows={2} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Alamat *</label>
                <textarea value={formData.alamat || ''} onChange={(e) => setFormData({ ...formData, alamat: e.target.value })} rows={2} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Temuan *</label>
                <textarea value={formData.temuan || ''} onChange={(e) => setFormData({ ...formData, temuan: e.target.value })} rows={2} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Rekomendasi *</label>
                <textarea value={formData.rekomendasi || ''} onChange={(e) => setFormData({ ...formData, rekomendasi: e.target.value })} rows={2} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
            </>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button onClick={() => setModalOpen(false)} className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
              Batal
            </button>
            <button onClick={handleSave} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Simpan
            </button>
          </div>
        </div>
      </Modal>
    );
  };

  // If not logged in, show login page
  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
                <Menu className="w-5 h-5" />
              </button>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <School className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-800">BK Satu Data</h1>
                <p className="text-xs text-gray-500 hidden sm:block">{identitas.namaSekolah}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">{formatTanggalIndonesia()}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-sm font-medium text-gray-700 hidden md:block">{session?.username}</span>
                <button onClick={handleLogout} className="p-2 hover:bg-red-50 rounded-lg transition-colors" title="Keluar">
                  <LogOut className="w-4 h-4 text-red-600" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Navigation */}
          <nav className={cn("w-full lg:w-64 flex-shrink-0", sidebarOpen ? "block" : "hidden lg:block")}>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sticky top-24">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-3">
                {session?.role === 'admin' ? 'Menu Utama' : 'Menu Siswa'}
              </p>
              <div className="space-y-1">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => { setCurrentTab(item.id); setSidebarOpen(false); }}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                      currentTab === item.id ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    )}
                  >
                    <item.icon className={cn("w-5 h-5", currentTab === item.id ? "text-blue-600" : "text-gray-400")} />
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </nav>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {renderContent()}
          </main>
        </div>
      </div>

      {/* Modal */}
      {renderModalForm()}

      {/* Toast */}
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  );
}
