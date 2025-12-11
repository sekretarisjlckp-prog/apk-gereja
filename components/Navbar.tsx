import React, { useState, useEffect } from 'react';
import { Menu, X, Church, BookOpen, Heart, PieChart, Home, Settings, Download, Share } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Check if device is iOS
    const isIosDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    setIsIOS(isIosDevice);

    // Listen for install prompt on Android/Desktop
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = () => {
    if (deferredPrompt) {
      // Show Android/Desktop prompt
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult: any) => {
        if (choiceResult.outcome === 'accepted') {
          setDeferredPrompt(null);
        }
      });
    } else {
      // Show manual instructions (especially for iOS)
      setShowInstallModal(true);
      setIsOpen(false); // Close mobile menu if open
    }
  };

  const navItems = [
    { id: 'home', label: 'Beranda', icon: Home },
    { id: 'announcements', label: 'Warta', icon: BookOpen },
    { id: 'financials', label: 'Keuangan', icon: PieChart },
    { id: 'services', label: 'Layanan', icon: Heart },
    { id: 'assistant', label: 'Asisten', icon: Church },
    { id: 'admin', label: 'Admin', icon: Settings },
  ];

  return (
    <>
      <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => setActiveTab('home')}>
              <Church className="h-8 w-8 text-blue-400 mr-2" />
              <span className="font-bold text-xl tracking-tight">KPAC2onnect</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-2">
              <div className="flex items-baseline space-x-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center gap-2 ${
                      activeTab === item.id
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <item.icon size={16} />
                    {item.label}
                  </button>
                ))}
              </div>
              
              {/* Desktop Install Button */}
              <button
                onClick={handleInstallClick}
                className="ml-4 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md text-sm font-medium flex items-center gap-2 transition-colors"
              >
                <Download size={16} /> Install
              </button>
            </div>
            
            <div className="-mr-2 flex md:hidden items-center gap-2">
               {/* Mobile Install Button (Icon only) */}
               <button
                onClick={handleInstallClick}
                className="p-2 rounded-md text-emerald-400 hover:text-white hover:bg-slate-800 focus:outline-none"
                title="Install Aplikasi"
              >
                <Download className="h-6 w-6" />
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
              >
                {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden bg-slate-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpen(false);
                  }}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium flex items-center gap-2 ${
                    activeTab === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  <item.icon size={18} />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Install Instructions Modal */}
      {showInstallModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 relative">
            <button 
              onClick={() => setShowInstallModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X size={24} />
            </button>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                <Download size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Install KPAC2onnect</h3>
              <p className="text-slate-600 text-sm mb-6">
                Pasang aplikasi ini di layar utama HP Anda agar lebih mudah diakses tanpa membuka browser.
              </p>

              {isIOS ? (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left space-y-3">
                  <p className="font-semibold text-slate-800 text-sm">Pengguna iPhone (iOS):</p>
                  <div className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="bg-blue-600 text-white w-5 h-5 flex items-center justify-center rounded-full text-xs flex-shrink-0 mt-0.5">1</span>
                    <span>Ketuk tombol <strong>Share</strong> <Share size={14} className="inline mx-1" /> di bawah layar Safari.</span>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-slate-600">
                     <span className="bg-blue-600 text-white w-5 h-5 flex items-center justify-center rounded-full text-xs flex-shrink-0 mt-0.5">2</span>
                    <span>Geser ke atas dan pilih <strong>"Add to Home Screen"</strong> (Tambah ke Layar Utama).</span>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left space-y-3">
                  <p className="font-semibold text-slate-800 text-sm">Pengguna Android (Chrome):</p>
                  <div className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="bg-blue-600 text-white w-5 h-5 flex items-center justify-center rounded-full text-xs flex-shrink-0 mt-0.5">1</span>
                    <span>Ketuk menu <strong>Titik Tiga</strong> di pojok kanan atas browser.</span>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="bg-blue-600 text-white w-5 h-5 flex items-center justify-center rounded-full text-xs flex-shrink-0 mt-0.5">2</span>
                    <span>Pilih <strong>"Install App"</strong> atau <strong>"Add to Home Screen"</strong>.</span>
                  </div>
                </div>
              )}
              
              <button 
                onClick={() => setShowInstallModal(false)}
                className="mt-6 w-full py-3 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors"
              >
                Saya Mengerti
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};