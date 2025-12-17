import React, { useState, useEffect } from 'react';
import { JournalEntry, HomeroomTeacher } from '../types';

interface TeacherDashboardProps {
  currentTeacher: HomeroomTeacher;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ currentTeacher }) => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  // We don't need manual filter state anymore because it's locked to the teacher's class
  // const [filterClass, setFilterClass] = useState<string>('ALL'); 

  useEffect(() => {
    const allEntries = JSON.parse(localStorage.getItem('journal_entries') || '[]');
    setEntries(allEntries.sort((a: JournalEntry, b: JournalEntry) => b.timestamp - a.timestamp));
  }, []);

  const handlePrint = () => {
    // Add a small delay to ensure UI is stable before printing
    setTimeout(() => {
      window.print();
    }, 100);
  };

  // Filter Logic: Only show entries where the student's class matches the teacher's class
  const filteredEntries = entries.filter(e => e.studentClass === currentTeacher.classRoom);

  return (
    <div className="space-y-6 print:space-y-0 print:block">
      {/* HEADER SECTION: Changed bg-slate-200 -> bg-slate-300 (Lebih gelap) */}
      <div className="flex flex-col items-center text-center gap-6 no-print bg-slate-300 p-6 rounded-xl border border-slate-400 shadow-sm">
        <div className="w-full">
          {/* Judul Dashboard Removed */}
          
          <div className="space-y-2">
            {/* Teks Laporan Baru - Dikecilkan dan diatur agar wrap 2 baris */}
            <p className="text-lg md:text-xl font-extrabold text-black uppercase tracking-wide leading-tight max-w-2xl mx-auto">
              Laporan Jurnal 7 Kebiasaan Anak Indonesia Hebat
            </p>
            
            {/* Teks Wali Kelas Baru (Tanpa Kurung) */}
            <p className="text-lg font-bold text-black">
              Wali Kelas : {currentTeacher.name}
            </p>
          </div>
        </div>

        {/* Tombol Print (Centered) */}
        <div className="flex justify-center">
          <button 
            type="button"
            onClick={handlePrint}
            className="flex items-center space-x-2 bg-secondary hover:bg-violet-600 text-white px-6 py-2 rounded-lg transition-colors shadow-lg cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span>Cetak PDF</span>
          </button>
        </div>
      </div>

      {/* Main Table Container: Changed bg-slate-200 -> bg-slate-300 (Lebih gelap) */}
      {/* Added print:overflow-visible, print:shadow-none, print:border-none to ensure table expands on paper */}
      <div className="bg-slate-300 dark:bg-slate-300 rounded-xl shadow-md overflow-hidden border border-slate-400 print:overflow-visible print:bg-transparent print:shadow-none print:border-none print:rounded-none">
        <div className="overflow-x-auto print:overflow-visible">
          <table className="w-full text-sm text-left text-gray-800 print:w-full">
            {/* Table Header: Changed bg-slate-300 -> bg-slate-400 (Lebih gelap) */}
            <thead className="text-xs text-black uppercase bg-slate-400 border-b border-slate-500 print:bg-gray-100 print:text-black">
              <tr>
                <th className="px-6 py-3 font-bold text-center">Tanggal</th>
                <th className="px-6 py-3 font-bold text-center">Siswa</th>
                <th className="px-6 py-3 font-bold text-center">Bangun</th>
                <th className="px-6 py-3 font-bold text-center">Beribadah / Sholat</th>
                <th className="px-6 py-3 font-bold text-center">Olahraga</th>
                <th className="px-6 py-3 font-bold text-center">Makan Sehat</th>
                <th className="px-6 py-3 font-bold text-center">Belajar</th>
                <th className="px-6 py-3 font-bold text-center">Sosial</th>
                <th className="px-6 py-3 font-bold text-center">Tidur</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-400">
              {filteredEntries.length === 0 ? (
                <tr>
                  {/* Empty Row: Changed bg-slate-50 -> bg-slate-200 */}
                  <td colSpan={9} className="px-6 py-8 text-center bg-slate-200 text-gray-800 font-medium print:bg-white print:border-gray-300">
                    {entries.length > 0 
                      ? `Belum ada data jurnal untuk kelas ${currentTeacher.classRoom}.` 
                      : "Belum ada data jurnal yang masuk."}
                  </td>
                </tr>
              ) : (
                filteredEntries.map((entry) => (
                  // Row: Changed bg-slate-50 -> bg-slate-200
                  // Hover: Changed bg-white -> bg-slate-100
                  <tr key={entry.id} className="bg-slate-200 border-b border-slate-300 hover:bg-slate-100 transition-colors print:bg-white print:border-gray-300">
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-black text-center">{entry.date}</td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-black">{entry.studentName}</div>
                      <div className="text-xs text-gray-700">{entry.studentClass.split('-')[0]}</div>
                    </td>
                    <td className="px-6 py-4 text-black text-center">{entry.wakeTime}</td>
                    
                    {/* MERGED COLUMN: Beribadah / Sholat */}
                    <td className="px-6 py-4 text-center">
                      {entry.ibadah ? (
                        <span className="font-medium text-violet-900 print:text-black">{entry.ibadah}</span>
                      ) : entry.worship ? (
                        <span className="text-xs font-medium text-emerald-900 print:text-black leading-snug block min-w-[140px] whitespace-normal text-left mx-auto">{entry.worship}</span>
                      ) : (
                        '-'
                      )}
                    </td>

                    <td className="px-6 py-4 text-black text-center">{entry.exercise}</td>
                    <td className="px-6 py-4 text-black text-center">{entry.healthyFood}</td>
                    <td className="px-6 py-4 text-black text-center">{entry.study}</td>
                    <td className="px-6 py-4 text-black text-center">{entry.social}</td>
                    <td className="px-6 py-4 text-black text-center">{entry.sleepTime}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Print Only Footer - Updated to match new title */}
      <div className="hidden print-only mt-8 text-center text-sm text-black font-medium">
        <p>Dicetak pada: {new Date().toLocaleString()}</p>
        <p>Laporan Jurnal 7 Kebiasaan Anak Indonesia Hebat</p>
        <p>Kelas {currentTeacher.classRoom} - Wali Kelas : {currentTeacher.name}</p>
        <p>SMPN 110 JAKARTA</p>
      </div>
    </div>
  );
};