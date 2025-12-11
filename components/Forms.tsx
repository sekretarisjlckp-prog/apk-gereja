import React, { useState } from 'react';
import { RequestType } from '../types';
import { Send, Heart, Book, UserPlus } from 'lucide-react';
import { dataService } from '../services/dataService';

export const ServiceForms: React.FC = () => {
  const [activeForm, setActiveForm] = useState<RequestType>(RequestType.PRAYER);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form States
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [address, setAddress] = useState('');
  const [topic, setTopic] = useState('Dasar-dasar Kekristenan');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate network delay for better UX
    setTimeout(() => {
      dataService.addRequest({
        type: activeForm,
        name,
        phone,
        message,
        address: activeForm === RequestType.VISITATION ? address : undefined,
        topic: activeForm === RequestType.BIBLE_STUDY ? topic : undefined,
      });

      setLoading(false);
      setSubmitted(true);
      
      // Reset form fields
      setName('');
      setPhone('');
      setMessage('');
      setAddress('');
      setTopic('Dasar-dasar Kekristenan');

      setTimeout(() => setSubmitted(false), 3000);
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-slate-900">Layanan Jemaat</h2>
        <p className="mt-4 text-lg text-slate-600">Kami siap melayani kebutuhan rohani Anda. Silakan isi formulir di bawah ini.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Form Tabs */}
        <div className="flex border-b border-slate-200">
          <button
            onClick={() => setActiveForm(RequestType.PRAYER)}
            className={`flex-1 py-4 text-sm font-medium text-center flex justify-center items-center gap-2 transition-colors
              ${activeForm === RequestType.PRAYER ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Heart size={18} /> Permohonan Doa
          </button>
          <button
            onClick={() => setActiveForm(RequestType.BIBLE_STUDY)}
            className={`flex-1 py-4 text-sm font-medium text-center flex justify-center items-center gap-2 transition-colors
              ${activeForm === RequestType.BIBLE_STUDY ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Book size={18} /> Belajar Alkitab
          </button>
          <button
            onClick={() => setActiveForm(RequestType.VISITATION)}
            className={`flex-1 py-4 text-sm font-medium text-center flex justify-center items-center gap-2 transition-colors
              ${activeForm === RequestType.VISITATION ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <UserPlus size={18} /> Perlawatan
          </button>
        </div>

        {/* Form Content */}
        <div className="p-8">
          {submitted ? (
            <div className="text-center py-10 animate-fade-in">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
                <Send size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Permintaan Terkirim!</h3>
              <p className="text-slate-600 mt-2">Tim pelayanan kami akan segera menghubungi Anda melalui WhatsApp.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700">Nama Lengkap</label>
                  <input 
                    required 
                    type="text" 
                    id="name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 block w-full px-4 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                    placeholder="John Doe" 
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700">Nomor WhatsApp</label>
                  <input 
                    required 
                    type="tel" 
                    id="phone" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1 block w-full px-4 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                    placeholder="0812..." 
                  />
                </div>
              </div>

              {activeForm === RequestType.VISITATION && (
                 <div>
                 <label htmlFor="address" className="block text-sm font-medium text-slate-700">Alamat Lengkap</label>
                 <textarea 
                   required 
                   id="address" 
                   rows={2} 
                   value={address}
                   onChange={(e) => setAddress(e.target.value)}
                   className="mt-1 block w-full px-4 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                   placeholder="Jl. Kemang..." 
                 />
               </div>
              )}

              {activeForm === RequestType.BIBLE_STUDY && (
                 <div>
                 <label htmlFor="topic" className="block text-sm font-medium text-slate-700">Topik yang Diminati</label>
                 <select 
                   id="topic" 
                   value={topic}
                   onChange={(e) => setTopic(e.target.value)}
                   className="mt-1 block w-full px-4 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                 >
                    <option>Dasar-dasar Kekristenan</option>
                    <option>Nubuatan (Daniel & Wahyu)</option>
                    <option>Keluarga Bahagia</option>
                    <option>Kesehatan Hidup</option>
                    <option>Lainnya</option>
                 </select>
               </div>
              )}

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700">
                  {activeForm === RequestType.PRAYER ? 'Pokok Doa' : activeForm === RequestType.BIBLE_STUDY ? 'Catatan Tambahan' : 'Alasan Kunjungan'}
                </label>
                <textarea 
                  required 
                  id="message" 
                  rows={4} 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1 block w-full px-4 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                  placeholder={activeForm === RequestType.PRAYER ? "Tuliskan pergumulan atau ucapan syukur Anda..." : "Ceritakan kebutuhan Anda..."} 
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className={`flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {loading ? 'Mengirim...' : 'Kirim Permintaan'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
