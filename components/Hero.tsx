import React from 'react';
import { Calendar, Clock, MapPin, ExternalLink } from 'lucide-react';

export const Hero: React.FC<{ onNavigate: (tab: string) => void }> = ({ onNavigate }) => {
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=Gereja+Masehi+Advent+Hari+Ketujuh+Jemaat+Kemang+Pratama+Bekasi";

  return (
    <div className="relative bg-slate-900 text-white overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=2" 
          alt="Church Background" 
          className="w-full h-full object-cover opacity-20"
        />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="text-center">
          <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
            <span className="block">Selamat Datang di</span>
            <span className="block text-blue-400">Gereja Advent Kemang Pratama</span>
          </h1>
          
          {/* Slogan added here */}
          <p className="mt-4 text-xl md:text-2xl font-semibold text-blue-200 italic tracking-wide">
            "Gereja yang Ramah, Gereja yang Melayani dan Gereja yang Beribadah"
          </p>

          <p className="mt-6 max-w-md mx-auto text-base text-slate-300 sm:text-lg md:mt-8 md:text-xl md:max-w-3xl">
            "Sebab di mana dua atau tiga orang berkumpul dalam Nama-Ku, di situ Aku ada di tengah-tengah mereka." - Matius 18:20
          </p>
          <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center gap-4">
            <button
              onClick={() => onNavigate('services')}
              className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-slate-900 bg-blue-400 hover:bg-blue-500 md:py-4 md:text-lg md:px-10 transition-colors"
            >
              Permohonan Doa
            </button>
            <button
              onClick={() => onNavigate('announcements')}
              className="mt-3 w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-100 bg-slate-800 hover:bg-slate-700 md:py-4 md:text-lg md:px-10 transition-colors sm:mt-0"
            >
              Warta Jemaat
            </button>
          </div>
        </div>

        {/* Schedule Cards */}
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="bg-white/10 backdrop-blur-md overflow-hidden shadow rounded-lg p-6 border border-white/10">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-500 rounded-md p-3">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5">
                <h3 className="text-lg font-medium text-white">Sekolah Sabat</h3>
                <p className="mt-1 text-sm text-slate-300">Sabtu, 09:00 WIB</p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md overflow-hidden shadow rounded-lg p-6 border border-white/10">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-500 rounded-md p-3">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5">
                <h3 className="text-lg font-medium text-white">Kebaktian Khotbah</h3>
                <p className="mt-1 text-sm text-slate-300">Sabtu, 10:30 WIB</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md overflow-hidden shadow rounded-lg p-6 border border-white/10">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-500 rounded-md p-3">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5">
                <h3 className="text-lg font-medium text-white">Kelas Kemajuan</h3>
                <p className="mt-1 text-sm text-slate-300">Sabtu, 14:00 WIB</p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md overflow-hidden shadow rounded-lg p-6 border border-white/10">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-500 rounded-md p-3">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5">
                <h3 className="text-lg font-medium text-white">Kebaktian Pemuda</h3>
                <p className="mt-1 text-sm text-slate-300">Sabtu, 16:30 WIB</p>
              </div>
            </div>
          </div>

          {/* Location Card with Link */}
          <a 
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block bg-white/10 backdrop-blur-md overflow-hidden shadow rounded-lg p-6 border border-white/10 sm:col-span-2 lg:col-span-1 hover:bg-white/20 transition-all cursor-pointer"
          >
            <div className="flex items-start">
              <div className="flex-shrink-0 bg-blue-500 rounded-md p-3 group-hover:bg-blue-400 transition-colors">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5">
                <h3 className="text-lg font-medium text-white flex items-center gap-2">
                  Lokasi
                  <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="mt-1 text-sm text-slate-300 group-hover:text-white transition-colors">
                  Jl. Kemang Wijaya Kusuma Raya, Bojong Menteng, Rawalumbu, Bekasi
                </p>
                <p className="mt-2 text-xs text-blue-300 font-semibold flex items-center group-hover:text-blue-200">
                  Buka di Google Maps &rarr;
                </p>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};