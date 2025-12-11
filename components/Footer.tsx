import React from 'react';
import { Facebook, Instagram, Globe, Users, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=Gereja+Masehi+Advent+Hari+Ketujuh+Jemaat+Kemang+Pratama+Bekasi";

  return (
    <footer className="bg-slate-900 text-white pt-12 pb-8 mt-auto border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Column 1: Identity */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-blue-400 mb-4">KPAC2onnect</h3>
            <a 
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-slate-400 text-sm leading-relaxed hover:text-blue-400 transition-colors group"
            >
              <p>Gereja Masehi Advent Hari Ketujuh</p>
              <p>Jemaat Kemang Pratama</p>
              <p>Jl. Kemang Wijaya Kusuma Raya</p>
              <p>Bojong Menteng, Rawalumbu, Bekasi</p>
              <div className="flex items-center justify-center md:justify-start gap-1 mt-2 text-xs text-blue-500 font-medium opacity-80 group-hover:opacity-100">
                <MapPin size={12} />
                <span>Lihat Peta</span>
              </div>
            </a>
          </div>

          {/* Column 2: Social Links */}
          <div className="flex flex-col items-center">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4">
              Terhubung Dengan Kami
            </h3>
            <div className="flex space-x-6">
              {/* Facebook Page */}
              <a
                href="https://www.facebook.com/GMAHKKemangPratama" 
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-1 text-slate-400 hover:text-blue-500 transition-colors"
                title="Facebook Page"
              >
                <div className="p-3 bg-slate-800 rounded-full group-hover:bg-slate-700 transition-colors shadow-lg border border-slate-700 group-hover:border-blue-500">
                  <Facebook size={20} />
                </div>
                <span className="text-[10px] font-medium text-slate-500 group-hover:text-blue-500 transition-colors">Page</span>
              </a>

              {/* Facebook Group */}
              <a
                href="https://www.facebook.com/groups/1623096677993916"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-1 text-slate-400 hover:text-blue-400 transition-colors"
                title="Facebook Group"
              >
                 <div className="p-3 bg-slate-800 rounded-full group-hover:bg-slate-700 transition-colors shadow-lg border border-slate-700 group-hover:border-blue-400">
                  <Users size={20} />
                </div>
                <span className="text-[10px] font-medium text-slate-500 group-hover:text-blue-400 transition-colors">Group</span>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/kemang.youth?igsh=NzBoOGh3dmp6bHlu"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-1 text-slate-400 hover:text-pink-500 transition-colors"
                title="Instagram"
              >
                 <div className="p-3 bg-slate-800 rounded-full group-hover:bg-slate-700 transition-colors shadow-lg border border-slate-700 group-hover:border-pink-500">
                  <Instagram size={20} />
                </div>
                <span className="text-[10px] font-medium text-slate-500 group-hover:text-pink-500 transition-colors">Instagram</span>
              </a>

              {/* Website */}
              <a
                href="https://www.adventkemangpratama.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-1 text-slate-400 hover:text-emerald-400 transition-colors"
                title="Website Resmi"
              >
                 <div className="p-3 bg-slate-800 rounded-full group-hover:bg-slate-700 transition-colors shadow-lg border border-slate-700 group-hover:border-emerald-400">
                  <Globe size={20} />
                </div>
                <span className="text-[10px] font-medium text-slate-500 group-hover:text-emerald-400 transition-colors">Website</span>
              </a>
            </div>
          </div>

          {/* Column 3: Copyright */}
          <div className="text-center md:text-right flex flex-col justify-center">
             <p className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} KPAC2onnect.
            </p>
            <p className="text-sm text-slate-500 mt-1">All rights reserved.</p>
            <div className="text-xs text-slate-500 mt-2 italic flex flex-col gap-1">
              <span>Gereja yang Ramah,</span>
              <span>Gereja yang Melayani,</span>
              <span>dan Gereja yang Beribadah.</span>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-6 text-center">
           <p className="text-xs text-slate-600">
             Kunjungi media sosial kami untuk pembaruan terkini dan dokumentasi kegiatan.
           </p>
        </div>
      </div>
    </footer>
  );
};