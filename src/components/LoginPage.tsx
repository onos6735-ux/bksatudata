import { useState } from 'react';
import { School, User, Lock, Eye, EyeOff, AlertCircle, Shield } from 'lucide-react';
import { DB } from '../utils/db';

interface LoginPageProps {
  onLogin: (role: 'admin' | 'siswa', username: string, siswaData?: any) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loginType, setLoginType] = useState<'admin' | 'siswa'>('admin');

  const identitas = DB.getIdentitas();
  const siswaList = DB.getSiswa();

  // Default admin credentials (fallback)
  const ADMIN_USERNAME = 'admin';
  const ADMIN_PASSWORD = 'admin55';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulasi delay
    await new Promise(resolve => setTimeout(resolve, 300));

    if (!username || !password) {
      setError('Username dan password harus diisi!');
      setIsLoading(false);
      return;
    }

    if (loginType === 'admin') {
      // Cek login admin - gunakan password dari identitas atau default
      const adminPassword = identitas?.adminPassword || ADMIN_PASSWORD;
      
      console.log('Login attempt:', { username, password, adminPassword }); // Debug
      
      if (username === ADMIN_USERNAME && password === adminPassword) {
        onLogin('admin', 'admin');
      } else {
        setError('Username atau password salah!\n\nUsername: admin\nPassword: admin55');
      }
    } else {
      // Cek login siswa berdasarkan NISN
      const siswa = siswaList.find(s => s.nisn === username);
      if (siswa) {
        // Untuk siswa, gunakan NISN atau password 'siswa123'
        if (password === 'siswa123' || password === siswa.nisn) {
          onLogin('siswa', siswa.namaSiswa, siswa);
        } else {
          setError('Password salah! Gunakan: siswa123');
        }
      } else {
        setError('NISN tidak ditemukan!');
      }
    }

    setIsLoading(false);
  };

  const quickLoginAdmin = () => {
    setUsername(ADMIN_USERNAME);
    setPassword(ADMIN_PASSWORD);
    setLoginType('admin');
    setError('');
  };

  const quickLoginSiswa = () => {
    if (siswaList.length > 0) {
      setUsername(siswaList[0].nisn);
      setPassword('siswa123');
      setLoginType('siswa');
      setError('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo & Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-2xl shadow-xl mb-4">
            <School className="w-12 h-12 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">BK Satu Data</h1>
          <p className="text-blue-200">{identitas?.namaSekolah || 'SMP Negeri 4 Fakfak'}</p>
          <p className="text-blue-300 text-sm">Sistem Bimbingan & Konseling</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-xl font-semibold text-gray-800 text-center mb-6">Masuk ke Akun Anda</h2>

          {/* Login Type Toggle */}
          <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
            <button
              type="button"
              onClick={() => { setLoginType('admin'); setError(''); }}
              className={`flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-all ${
                loginType === 'admin'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Shield className="w-4 h-4" />
                Administrator
              </div>
            </button>
            <button
              type="button"
              onClick={() => { setLoginType('siswa'); setError(''); }}
              className={`flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-all ${
                loginType === 'siswa'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <School className="w-4 h-4" />
                Siswa
              </div>
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Error Message */}
            {error && (
              <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <pre className="whitespace-pre-wrap font-sans">{error}</pre>
              </div>
            )}

            {/* Username/NISN Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {loginType === 'admin' ? 'Username' : 'NISN (Nomor Induk Siswa)'}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={loginType === 'admin' ? 'Masukkan username' : 'Masukkan NISN'}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                  ) : (
                    <Eye className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Memproses...
                </div>
              ) : (
                'Masuk'
              )}
            </button>
          </form>

          {/* Quick Login Buttons */}
          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-xs text-gray-400 text-center mb-3">Login Cepat (Demo)</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={quickLoginAdmin}
                className="flex-1 py-2 px-3 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-medium hover:bg-emerald-200 transition-colors"
              >
                👨‍💼 Login Admin
              </button>
              <button
                type="button"
                onClick={quickLoginSiswa}
                className="flex-1 py-2 px-3 bg-blue-100 text-blue-700 rounded-lg text-xs font-medium hover:bg-blue-200 transition-colors"
              >
                🎓 Login Siswa
              </button>
            </div>
          </div>

          {/* Help Text */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="text-center text-sm text-gray-500 space-y-2">
              {loginType === 'admin' ? (
                <>
                  <p className="flex items-center justify-center gap-1">
                    <Shield className="w-3 h-3" />
                    <span className="font-medium text-gray-700">Admin:</span> admin / admin55
                  </p>
                </>
              ) : (
                <>
                  <p className="flex items-center justify-center gap-1">
                    <School className="w-3 h-3" />
                    <span className="font-medium text-gray-700">Siswa:</span> NISN / siswa123
                  </p>
                  <p className="text-xs text-gray-400">
                    Contoh: {siswaList[0]?.nisn || '0098234121'}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-blue-200 text-sm">
            © 2024 {identitas?.namaSekolah || 'SMP Negeri 4 Fakfak'}
          </p>
          <p className="text-blue-300 text-xs mt-1">
            Dikembangkan dengan ❤️ untuk Pendidikan
          </p>
        </div>
      </div>
    </div>
  );
}
