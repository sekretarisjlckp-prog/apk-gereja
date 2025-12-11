import React, { useState, useEffect } from 'react';
import { Trash2, Plus, Save, Settings, DollarSign, FileText, Mail, CheckCircle, Clock, Lock, LogOut, KeyRound, Shield, X, FileDown } from 'lucide-react';
import { Announcement, FinancialRecord, ServiceRequest, RequestType, Bulletin } from '../types';
import { dataService } from '../services/dataService';

export const AdminPanel: React.FC = () => {
  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState(false);
  
  // Change Password State
  const [isChangePwModalOpen, setIsChangePwModalOpen] = useState(false);
  const [pwCurrent, setPwCurrent] = useState('');
  const [pwNew, setPwNew] = useState('');
  const [pwConfirm, setPwConfirm] = useState('');
  const [pwError, setPwError] = useState('');

  // App Data State
  const [activeSection, setActiveSection] = useState<'announcements' | 'financials' | 'inbox' | 'bulletins'>('inbox');
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [bulletins, setBulletins] = useState<Bulletin[]>([]);
  const [financials, setFinancials] = useState<FinancialRecord[]>([]);
  const [requests, setRequests] = useState<ServiceRequest[]>([]);

  // Form State for new Announcement
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newCategory, setNewCategory] = useState<'Event' | 'News' | 'Important'>('News');

  // Form State for new Bulletin
  const [newBulTitle, setNewBulTitle] = useState('');
  const [newBulDate, setNewBulDate] = useState('');
  const [newBulUrl, setNewBulUrl] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      setAnnouncements(dataService.getAnnouncements());
      setFinancials(dataService.getFinancials());
      setRequests(dataService.getRequests());
      setBulletins(dataService.getBulletins());
    }
  }, [isAuthenticated]);

  // --- Auth Handlers ---
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const storedPassword = dataService.getAdminPassword();
    
    if (passwordInput === storedPassword) {
      setIsAuthenticated(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPasswordInput('');
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPwError('');

    const realCurrentPw = dataService.getAdminPassword();

    if (pwCurrent !== realCurrentPw) {
      setPwError('Password saat ini salah.');
      return;
    }

    if (pwNew.length < 4) {
      setPwError('Password baru minimal 4 karakter.');
      return;
    }

    if (pwNew !== pwConfirm) {
      setPwError('Konfirmasi password baru tidak cocok.');
      return;
    }

    dataService.setAdminPassword(pwNew);
    alert('Password berhasil diubah!');
    setIsChangePwModalOpen(false);
    setPwCurrent('');
    setPwNew('');
    setPwConfirm('');
  };

  // --- Announcement Handlers ---
  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = dataService.addAnnouncement({
      title: newTitle,
      content: newContent,
      date: newDate,
      category: newCategory
    });
    setAnnouncements(updated);
    setNewTitle('');
    setNewContent('');
    setNewDate('');
    alert('Warta berhasil ditambahkan!');
  };

  const handleDeleteAnnouncement = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus warta ini?')) {
      const updated = dataService.deleteAnnouncement(id);
      setAnnouncements(updated);
    }
  };

  // --- Bulletin Handlers ---
  const handleAddBulletin = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = dataService.addBulletin({
      title: newBulTitle,
      date: newBulDate,
      downloadUrl: newBulUrl
    });
    setBulletins(updated);
    setNewBulTitle('');
    setNewBulDate('');
    setNewBulUrl('');
    alert('Buletin berhasil ditambahkan!');
  };

  const handleDeleteBulletin = (id: string) => {
    if (confirm('Hapus buletin ini?')) {
      const updated = dataService.deleteBulletin(id);
      setBulletins(updated);
    }
  };

  // --- Financial Handlers ---
  const handleFinancialChange = (index: number, field: keyof FinancialRecord, value: string | number) => {
    const updated = [...financials];
    updated[index] = { ...updated[index], [field]: value };
    setFinancials(updated);
  };

  const saveFinancials = () => {
    dataService.saveFinancials(financials);
    alert('Data keuangan berhasil disimpan!');
  };

  // --- Request Handlers ---
  const handleStatusChange = (id: string, currentStatus: 'Pending' | 'Completed') => {
    const newStatus = currentStatus === 'Pending' ? 'Completed' : 'Pending';
    const updated = dataService.updateRequestStatus(id, newStatus);
    setRequests(updated);
  };

  const handleDeleteRequest = (id: string) => {
    if (confirm('Hapus permintaan ini?')) {
      const updated = dataService.deleteRequest(id);
      setRequests(updated);
    }
  };

  const getRequestBadge = (type: RequestType) => {
    switch (type) {
      case RequestType.PRAYER:
        return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-pink-100 text-pink-800">Doa</span>;
      case RequestType.BIBLE_STUDY:
        return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-indigo-100 text-indigo-800">Alkitab</span>;
      case RequestType.VISITATION:
        return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-teal-100 text-teal-800">Lawatan</span>;
      default:
        return null;
    }
  };

  // --- Login Screen Render ---
  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-200 text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-600">
            <Lock size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Akses Terbatas</h2>
          <p className="text-slate-600 mb-6">Silakan masukkan kode akses untuk masuk ke panel admin.</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <KeyRound className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors ${
                  loginError ? 'border-red-300 bg-red-50 text-red-900 placeholder-red-400' : 'border-slate-300 bg-slate-50'
                }`}
                placeholder="Masukkan Kode Akses"
              />
            </div>
            {loginError && (
              <p className="text-sm text-red-600 text-left">Kode akses salah. Silakan coba lagi.</p>
            )}
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-colors"
            >
              Masuk
            </button>
          </form>
          <p className="mt-6 text-xs text-slate-400">
            Hubungi sekretaris jemaat jika Anda lupa kode akses.
          </p>
        </div>
      </div>
    );
  }

  // --- Authenticated Admin Panel Render ---
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-extrabold text-slate-900 flex items-center gap-2 justify-center md:justify-start">
            <Settings className="text-slate-600" size={32} />
            Panel Admin
          </h2>
          <p className="mt-2 text-slate-600">Update data warta, laporan keuangan, dan kelola permintaan jemaat.</p>
        </div>
        <div className="flex gap-2">
           <button 
            onClick={() => setIsChangePwModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-colors border border-slate-200 text-sm font-medium"
          >
            <Shield size={16} /> Ubah Password
          </button>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors border border-red-200 text-sm font-medium"
          >
            <LogOut size={16} /> Keluar
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
        <div className="flex border-b border-slate-200 overflow-x-auto">
          <button
            onClick={() => setActiveSection('inbox')}
            className={`flex-1 min-w-[120px] py-4 text-sm font-medium flex items-center justify-center gap-2 ${
              activeSection === 'inbox' ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Mail size={18} /> Kotak Masuk
          </button>
          <button
            onClick={() => setActiveSection('announcements')}
            className={`flex-1 min-w-[120px] py-4 text-sm font-medium flex items-center justify-center gap-2 ${
              activeSection === 'announcements' ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <FileText size={18} /> Kelola Warta
          </button>
          <button
            onClick={() => setActiveSection('bulletins')}
            className={`flex-1 min-w-[120px] py-4 text-sm font-medium flex items-center justify-center gap-2 ${
              activeSection === 'bulletins' ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <FileDown size={18} /> Kelola Buletin
          </button>
          <button
            onClick={() => setActiveSection('financials')}
            className={`flex-1 min-w-[120px] py-4 text-sm font-medium flex items-center justify-center gap-2 ${
              activeSection === 'financials' ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <DollarSign size={18} /> Kelola Keuangan
          </button>
        </div>

        <div className="p-6">
          {activeSection === 'inbox' && (
            <div className="space-y-6">
               <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-800">Permintaan Pelayanan Masuk</h3>
                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                  {requests.filter(r => r.status === 'Pending').length} Pending
                </span>
              </div>
              
              {requests.length === 0 ? (
                <div className="text-center py-10 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                  <Mail className="mx-auto h-12 w-12 text-slate-300" />
                  <p className="mt-2 text-sm text-slate-500">Belum ada permintaan pelayanan baru.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {requests.map((req) => (
                    <div key={req.id} className={`p-4 rounded-lg border border-slate-200 transition-all ${req.status === 'Pending' ? 'bg-white shadow-sm border-l-4 border-l-blue-500' : 'bg-slate-50 opacity-75'}`}>
                      <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
                        <div className="flex-grow">
                          <div className="flex items-center gap-2 mb-1">
                            {getRequestBadge(req.type)}
                            <span className="text-xs text-slate-500 flex items-center gap-1">
                              <Clock size={12} /> {req.date}
                            </span>
                          </div>
                          <h4 className="font-bold text-slate-900">{req.name}</h4>
                          <p className="text-sm text-slate-600 mb-2">WhatsApp: {req.phone}</p>
                          
                          <div className="bg-slate-50 p-3 rounded text-sm text-slate-700 border border-slate-100">
                            {req.message && <p className="mb-1"><span className="font-semibold">Pesan:</span> {req.message}</p>}
                            {req.address && <p className="mb-1"><span className="font-semibold">Alamat:</span> {req.address}</p>}
                            {req.topic && <p className="mb-1"><span className="font-semibold">Topik:</span> {req.topic}</p>}
                          </div>
                        </div>

                        <div className="flex md:flex-col gap-2 shrink-0">
                          <button
                            onClick={() => handleStatusChange(req.id, req.status)}
                            className={`flex items-center justify-center gap-1 px-3 py-2 rounded text-xs font-medium border transition-colors ${
                              req.status === 'Pending' 
                                ? 'bg-white border-green-500 text-green-600 hover:bg-green-50' 
                                : 'bg-green-100 border-green-200 text-green-800'
                            }`}
                          >
                            <CheckCircle size={14} />
                            {req.status === 'Pending' ? 'Tandai Selesai' : 'Selesai'}
                          </button>
                          <button
                            onClick={() => handleDeleteRequest(req.id)}
                            className="flex items-center justify-center gap-1 px-3 py-2 rounded text-xs font-medium bg-white border border-red-200 text-red-500 hover:bg-red-50 hover:text-red-700 transition-colors"
                          >
                            <Trash2 size={14} /> Hapus
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeSection === 'announcements' && (
            <div className="space-y-8">
              {/* Add New Form */}
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <Plus size={20} className="text-blue-500" /> Tambah Warta Baru
                </h3>
                <form onSubmit={handleAddAnnouncement} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      required
                      type="text"
                      placeholder="Judul Warta"
                      value={newTitle}
                      onChange={e => setNewTitle(e.target.value)}
                      className="w-full px-4 py-2 rounded-md border border-slate-300 focus:ring-2 focus:ring-blue-500"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        required
                        type="text"
                        placeholder="Tanggal (contoh: 12 Okt 2023)"
                        value={newDate}
                        onChange={e => setNewDate(e.target.value)}
                        className="w-full px-4 py-2 rounded-md border border-slate-300 focus:ring-2 focus:ring-blue-500"
                      />
                      <select
                        value={newCategory}
                        onChange={e => setNewCategory(e.target.value as any)}
                        className="w-full px-4 py-2 rounded-md border border-slate-300 focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="News">Berita</option>
                        <option value="Event">Acara</option>
                        <option value="Important">Penting</option>
                      </select>
                    </div>
                  </div>
                  <textarea
                    required
                    placeholder="Isi pengumuman..."
                    rows={3}
                    value={newContent}
                    onChange={e => setNewContent(e.target.value)}
                    className="w-full px-4 py-2 rounded-md border border-slate-300 focus:ring-2 focus:ring-blue-500"
                  />
                  <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium">
                    Terbitkan Warta
                  </button>
                </form>
              </div>

              {/* List */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-800">Daftar Warta Aktif</h3>
                {announcements.map((item) => (
                  <div key={item.id} className="flex justify-between items-start bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                    <div>
                      <h4 className="font-semibold text-slate-900">{item.title}</h4>
                      <p className="text-xs text-slate-500">{item.date} • {item.category}</p>
                      <p className="text-sm text-slate-600 mt-1">{item.content}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteAnnouncement(item.id)}
                      className="text-red-500 hover:text-red-700 p-2"
                      title="Hapus"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'bulletins' && (
            <div className="space-y-8">
               <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <Plus size={20} className="text-blue-500" /> Tambah Buletin Digital
                </h3>
                <form onSubmit={handleAddBulletin} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      required
                      type="text"
                      placeholder="Judul Buletin (Contoh: Edisi 21 Oktober)"
                      value={newBulTitle}
                      onChange={e => setNewBulTitle(e.target.value)}
                      className="w-full px-4 py-2 rounded-md border border-slate-300 focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      required
                      type="text"
                      placeholder="Tanggal"
                      value={newBulDate}
                      onChange={e => setNewBulDate(e.target.value)}
                      className="w-full px-4 py-2 rounded-md border border-slate-300 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <input
                    required
                    type="url"
                    placeholder="Link Download PDF (Google Drive / Dropbox, dll)"
                    value={newBulUrl}
                    onChange={e => setNewBulUrl(e.target.value)}
                    className="w-full px-4 py-2 rounded-md border border-slate-300 focus:ring-2 focus:ring-blue-500"
                  />
                  <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium">
                    Upload Buletin
                  </button>
                </form>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-800">Daftar Buletin</h3>
                {bulletins.map((item) => (
                  <div key={item.id} className="flex justify-between items-center bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="bg-red-100 p-2 rounded text-red-600">
                        <FileText size={24} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900">{item.title}</h4>
                        <p className="text-xs text-slate-500">{item.date}</p>
                        <a href={item.downloadUrl} target="_blank" rel="noreferrer" className="text-xs text-blue-500 hover:underline">
                          {item.downloadUrl}
                        </a>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteBulletin(item.id)}
                      className="text-red-500 hover:text-red-700 p-2"
                      title="Hapus"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'financials' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-800">Edit Data Bulanan</h3>
                <button
                  onClick={saveFinancials}
                  className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 font-medium"
                >
                  <Save size={18} /> Simpan Perubahan
                </button>
              </div>
              
              <div className="overflow-x-auto pb-4">
                <table className="min-w-full divide-y divide-slate-200 border border-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <th rowSpan={2} className="px-4 py-3 text-left text-xs font-bold text-slate-700 uppercase tracking-wider border-r border-slate-200 sticky left-0 bg-slate-50 z-10 shadow-sm">Bulan</th>
                      
                      {/* Pemasukan Headers */}
                      <th colSpan={2} className="px-4 py-2 text-center text-xs font-bold text-slate-700 uppercase tracking-wider border-r border-slate-200 bg-indigo-50">Persepuluhan</th>
                      <th colSpan={2} className="px-4 py-2 text-center text-xs font-bold text-slate-700 uppercase tracking-wider border-r border-slate-200 bg-blue-50">Pers. Terpadu</th>
                      <th colSpan={2} className="px-4 py-2 text-center text-xs font-bold text-slate-700 uppercase tracking-wider border-r border-slate-200 bg-purple-50">Pers. Khusus</th>
                      
                      {/* Pengeluaran Header - NEW */}
                      <th colSpan={2} className="px-4 py-2 text-center text-xs font-bold text-white uppercase tracking-wider border-r border-slate-200 bg-red-500">Pengeluaran</th>
                      
                      <th colSpan={3} className="px-4 py-2 text-center text-xs font-bold text-slate-700 uppercase tracking-wider bg-green-50">Pers. Lainnya</th>
                    </tr>
                    <tr>
                      {/* Tithe */}
                      <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 bg-indigo-50 border-r border-slate-200">Realisasi</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 bg-indigo-50 border-r border-slate-200">Anggaran</th>
                      {/* Terpadu */}
                      <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 bg-blue-50 border-r border-slate-200">Realisasi</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 bg-blue-50 border-r border-slate-200">Anggaran</th>
                      {/* Khusus */}
                      <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 bg-purple-50 border-r border-slate-200">Realisasi</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 bg-purple-50 border-r border-slate-200">Anggaran</th>
                      
                      {/* Pengeluaran Columns - NEW */}
                      <th className="px-4 py-2 text-left text-xs font-medium text-red-800 bg-red-50 border-r border-slate-200">Realisasi</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-red-800 bg-red-50 border-r border-slate-200">Anggaran</th>
                      
                      {/* Others */}
                      <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 bg-green-50 border-r border-slate-200">Pemeliharaan</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 bg-green-50 border-r border-slate-200">Pendidikan</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 bg-green-50">Dorkas</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-200">
                    {financials.map((record, idx) => (
                      <tr key={record.month} className="hover:bg-slate-50">
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-bold text-slate-900 bg-white border-r border-slate-200 sticky left-0 z-10">
                          {record.month}
                        </td>
                        {/* Tithe */}
                        <td className="px-2 py-2 whitespace-nowrap bg-indigo-50/20">
                          <input type="number" value={record.tithe} onChange={(e) => handleFinancialChange(idx, 'tithe', Number(e.target.value))} className="w-24 px-2 py-1 border border-slate-300 rounded text-sm" />
                        </td>
                        <td className="px-2 py-2 whitespace-nowrap bg-indigo-50/20 border-r border-slate-200">
                          <input type="number" value={record.titheBudget} onChange={(e) => handleFinancialChange(idx, 'titheBudget', Number(e.target.value))} className="w-24 px-2 py-1 border border-slate-300 rounded text-sm" />
                        </td>
                        {/* Combined */}
                        <td className="px-2 py-2 whitespace-nowrap bg-blue-50/20">
                          <input type="number" value={record.combinedOffering} onChange={(e) => handleFinancialChange(idx, 'combinedOffering', Number(e.target.value))} className="w-24 px-2 py-1 border border-slate-300 rounded text-sm" />
                        </td>
                        <td className="px-2 py-2 whitespace-nowrap bg-blue-50/20 border-r border-slate-200">
                          <input type="number" value={record.combinedOfferingBudget} onChange={(e) => handleFinancialChange(idx, 'combinedOfferingBudget', Number(e.target.value))} className="w-24 px-2 py-1 border border-slate-300 rounded text-sm" />
                        </td>
                        {/* Special */}
                        <td className="px-2 py-2 whitespace-nowrap bg-purple-50/20">
                          <input type="number" value={record.specialOffering} onChange={(e) => handleFinancialChange(idx, 'specialOffering', Number(e.target.value))} className="w-24 px-2 py-1 border border-slate-300 rounded text-sm" />
                        </td>
                        <td className="px-2 py-2 whitespace-nowrap bg-purple-50/20 border-r border-slate-200">
                          <input type="number" value={record.specialOfferingBudget} onChange={(e) => handleFinancialChange(idx, 'specialOfferingBudget', Number(e.target.value))} className="w-24 px-2 py-1 border border-slate-300 rounded text-sm" />
                        </td>
                        
                        {/* Pengeluaran Inputs - NEW */}
                        <td className="px-2 py-2 whitespace-nowrap bg-red-50/20">
                          <input type="number" value={record.expense || 0} onChange={(e) => handleFinancialChange(idx, 'expense', Number(e.target.value))} className="w-24 px-2 py-1 border border-red-300 rounded text-sm focus:ring-red-500" />
                        </td>
                        <td className="px-2 py-2 whitespace-nowrap bg-red-50/20 border-r border-slate-200">
                          <input type="number" value={record.expenseBudget || 0} onChange={(e) => handleFinancialChange(idx, 'expenseBudget', Number(e.target.value))} className="w-24 px-2 py-1 border border-red-300 rounded text-sm focus:ring-red-500" />
                        </td>

                        {/* Others */}
                        <td className="px-2 py-2 whitespace-nowrap bg-green-50/20">
                          <input type="number" value={record.maintenanceOffering} onChange={(e) => handleFinancialChange(idx, 'maintenanceOffering', Number(e.target.value))} className="w-24 px-2 py-1 border border-slate-300 rounded text-sm" />
                        </td>
                        <td className="px-2 py-2 whitespace-nowrap bg-green-50/20">
                          <input type="number" value={record.educationOffering} onChange={(e) => handleFinancialChange(idx, 'educationOffering', Number(e.target.value))} className="w-24 px-2 py-1 border border-slate-300 rounded text-sm" />
                        </td>
                        <td className="px-2 py-2 whitespace-nowrap bg-green-50/20">
                          <input type="number" value={record.dorcasOffering} onChange={(e) => handleFinancialChange(idx, 'dorcasOffering', Number(e.target.value))} className="w-24 px-2 py-1 border border-slate-300 rounded text-sm" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-slate-500 italic">
                * Angka dalam format numerik penuh tanpa titik/koma (contoh: 15000000). Gunakan scroll horizontal untuk melihat semua kolom.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Change Password Modal */}
      {isChangePwModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Shield size={20} className="text-blue-600" />
                Ubah Password Admin
              </h3>
              <button onClick={() => setIsChangePwModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleChangePassword} className="p-6 space-y-4">
              {pwError && (
                <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg">
                  {pwError}
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Password Saat Ini</label>
                <input
                  type="password"
                  required
                  value={pwCurrent}
                  onChange={(e) => setPwCurrent(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Masukkan password lama"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Password Baru</label>
                <input
                  type="password"
                  required
                  value={pwNew}
                  onChange={(e) => setPwNew(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Minimal 4 karakter"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Konfirmasi Password Baru</label>
                <input
                  type="password"
                  required
                  value={pwConfirm}
                  onChange={(e) => setPwConfirm(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Ulangi password baru"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsChangePwModalOpen(false)}
                  className="px-4 py-2 text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg font-medium text-sm transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-lg font-medium text-sm transition-colors"
                >
                  Simpan Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};