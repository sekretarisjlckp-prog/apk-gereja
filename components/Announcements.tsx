import React, { useEffect, useState } from 'react';
import { FileText, Calendar, AlertCircle } from 'lucide-react';
import { Announcement, Bulletin } from '../types';
import { dataService } from '../services/dataService';

export const Announcements: React.FC = () => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [bulletins, setBulletins] = useState<Bulletin[]>([]);

  useEffect(() => {
    // Load data from service
    setAnnouncements(dataService.getAnnouncements());
    setBulletins(dataService.getBulletins());
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-slate-900">Warta & Buletin</h2>
        <p className="mt-4 text-lg text-slate-600">Informasi terbaru seputar kegiatan Gereja Advent Kemang Pratama.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Announcements List */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <AlertCircle className="text-blue-600" />
            Warta Terkini
          </h3>
          
          {announcements.length === 0 ? (
            <p className="text-slate-500 italic">Belum ada warta terbaru.</p>
          ) : (
            announcements.map((item) => (
              <div key={item.id} className="bg-white shadow-md rounded-lg p-6 border-l-4 border-blue-500 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start">
                  <h4 className="text-lg font-semibold text-slate-900">{item.title}</h4>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full 
                    ${item.category === 'Important' ? 'bg-red-100 text-red-800' : 
                      item.category === 'Event' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                    {item.category}
                  </span>
                </div>
                <p className="text-sm text-slate-500 mt-1 flex items-center gap-1">
                  <Calendar size={14} /> {item.date}
                </p>
                <p className="mt-3 text-slate-700">{item.content}</p>
              </div>
            ))
          )}
        </div>

        {/* Right Column: Bulletin Download */}
        <div className="lg:col-span-1">
          <div className="bg-slate-50 rounded-lg p-6 border border-slate-200 sticky top-24">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-4">
              <FileText className="text-blue-600" />
              Buletin Digital
            </h3>
            <p className="text-slate-600 mb-6 text-sm">
              Unduh buletin mingguan untuk mengikuti liturgi kebaktian dan ringkasan warta jemaat.
            </p>

            <div className="space-y-3">
              {bulletins.length === 0 ? (
                 <p className="text-slate-500 italic text-sm">Belum ada buletin yang diupload.</p>
              ) : (
                bulletins.map((item) => (
                  <a 
                    key={item.id} 
                    href={item.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center p-3 bg-white rounded-md shadow-sm border border-slate-100 cursor-pointer hover:bg-blue-50 transition-colors group"
                  >
                    <div className="bg-red-100 p-2 rounded text-red-600 mr-3 group-hover:bg-red-200 transition-colors">
                      <FileText size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 group-hover:text-blue-600 transition-colors">{item.title}</p>
                      <p className="text-xs text-slate-500">Tanggal: {item.date}</p>
                    </div>
                  </a>
                ))
              )}
            </div>
            
            <button className="w-full mt-6 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors font-medium">
              Lihat Arsip Buletin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};