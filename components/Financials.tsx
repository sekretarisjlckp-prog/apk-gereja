import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from 'recharts';
import { FinancialRecord } from '../types';
import { TrendingUp, DollarSign, PieChart as PieIcon, TrendingDown, Wallet } from 'lucide-react';
import { dataService } from '../services/dataService';

export const Financials: React.FC = () => {
  const [data, setData] = useState<FinancialRecord[]>([]);

  useEffect(() => {
    setData(dataService.getFinancials());
  }, []);

  const totalTithe = data.reduce((acc, curr) => acc + curr.tithe, 0);
  
  // Calculate total of all offering types
  const totalOfferings = data.reduce((acc, curr) => 
    acc + curr.combinedOffering + curr.specialOffering + curr.maintenanceOffering + curr.educationOffering + curr.dorcasOffering, 0);

  const totalIncome = totalTithe + totalOfferings;
  const totalExpenses = data.reduce((acc, curr) => acc + curr.expense, 0);
  const totalBalance = totalIncome - totalExpenses;

  // Pie Data: Distribution of specific offering types
  const offeringDistribution = [
    { name: 'Terpadu', value: data.reduce((acc, curr) => acc + curr.combinedOffering, 0) },
    { name: 'Khusus', value: data.reduce((acc, curr) => acc + curr.specialOffering, 0) },
    { name: 'Pemeliharaan', value: data.reduce((acc, curr) => acc + curr.maintenanceOffering, 0) },
    { name: 'Pendidikan', value: data.reduce((acc, curr) => acc + curr.educationOffering, 0) },
    { name: 'Dorkas', value: data.reduce((acc, curr) => acc + curr.dorcasOffering, 0) },
  ];

  const PIE_COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ec4899'];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-slate-200 shadow-lg rounded-lg">
          <p className="font-bold text-slate-800 mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  // Prepare data for Income vs Expense chart
  const chartData = data.map(item => ({
    ...item,
    totalIncome: item.tithe + item.combinedOffering + item.specialOffering + item.maintenanceOffering + item.educationOffering + item.dorcasOffering
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-slate-900">Laporan Keuangan</h2>
        <p className="mt-4 text-lg text-slate-600">Transparansi pengelolaan dana persepuluhan, persembahan, dan pengeluaran.</p>
        <p className="text-sm text-slate-500">Data Tahun Berjalan</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-600">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-full text-blue-600">
              <TrendingUp size={24} />
            </div>
            <div className="ml-4">
              <p className="text-xs font-medium text-slate-500 uppercase">Total Pemasukan</p>
              <p className="text-lg font-bold text-slate-900">{formatCurrency(totalIncome)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-500">
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-full text-red-600">
              <TrendingDown size={24} />
            </div>
            <div className="ml-4">
              <p className="text-xs font-medium text-slate-500 uppercase">Total Pengeluaran</p>
              <p className="text-lg font-bold text-slate-900">{formatCurrency(totalExpenses)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-emerald-500">
          <div className="flex items-center">
            <div className="p-3 bg-emerald-100 rounded-full text-emerald-600">
              <Wallet size={24} />
            </div>
            <div className="ml-4">
              <p className="text-xs font-medium text-slate-500 uppercase">Saldo (Surplus)</p>
              <p className={`text-lg font-bold ${totalBalance >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {formatCurrency(totalBalance)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-indigo-500">
          <div className="flex items-center">
            <div className="p-3 bg-indigo-100 rounded-full text-indigo-600">
              <DollarSign size={24} />
            </div>
            <div className="ml-4">
              <p className="text-xs font-medium text-slate-500 uppercase">Persepuluhan</p>
              <p className="text-lg font-bold text-slate-900">{formatCurrency(totalTithe)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="space-y-10">
        
        {/* Row 1: Income vs Expense (Arus Kas) */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Wallet className="text-emerald-600" />
            Arus Kas: Pemasukan vs Pengeluaran
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(value) => `${value / 1000000}jt`} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Area type="monotone" dataKey="totalIncome" name="Pemasukan" stroke="#3b82f6" fillOpacity={1} fill="url(#colorIncome)" strokeWidth={2} />
                <Area type="monotone" dataKey="expense" name="Pengeluaran" stroke="#ef4444" fillOpacity={1} fill="url(#colorExpense)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Row 2: Expense Analysis */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <TrendingDown className="text-red-600" />
            Realisasi Pengeluaran vs Anggaran
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(value) => `${value / 1000000}jt`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="expense" name="Realisasi Pengeluaran" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenseBudget" name="Anggaran Pengeluaran" fill="#fee2e2" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Row 3: Tithe vs Budget */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <TrendingUp className="text-indigo-600" />
            Realisasi Persepuluhan vs Anggaran
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(value) => `${value / 1000000}jt`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="tithe" name="Realisasi Persepuluhan" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                <Bar dataKey="titheBudget" name="Anggaran Persepuluhan" fill="#e0e7ff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Row 4: Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Detailed Stacked Bar */}
           <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Komposisi Persembahan Bulanan</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }} stackOffset="sign">
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(value) => `${value / 1000000}jt`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Bar dataKey="combinedOffering" name="Terpadu" stackId="a" fill={PIE_COLORS[0]} />
                  <Bar dataKey="specialOffering" name="Khusus" stackId="a" fill={PIE_COLORS[1]} />
                  <Bar dataKey="maintenanceOffering" name="Pemeliharaan" stackId="a" fill={PIE_COLORS[2]} />
                  <Bar dataKey="educationOffering" name="Pendidikan" stackId="a" fill={PIE_COLORS[3]} />
                  <Bar dataKey="dorcasOffering" name="Dorkas" stackId="a" fill={PIE_COLORS[4]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie Chart */}
          <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Proporsi Jenis Persembahan</h3>
            <div className="h-80 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={offeringDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {offeringDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => formatCurrency(value)} />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};