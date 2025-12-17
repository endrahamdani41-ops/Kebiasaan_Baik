import React, { useState, useEffect } from 'react';
import { Student, JournalEntry } from '../types';
import { getJournalFeedback } from '../services/geminiService';

interface StudentDashboardProps {
  student: Student;
  initialHomeroomTeacher?: string;
}

// Static configurations moved outside component
const HABIT_CONFIG = [
  { key: 'wakeTime', label: 'Bangun Pagi', icon: '🌅', color: 'from-orange-400 to-amber-500' },
  { key: 'ibadah', label: 'Beribadah', icon: '🙏', color: 'from-violet-400 to-fuchsia-500' },
  { key: 'worship', label: 'Sholat 5 Waktu', icon: '🕌', color: 'from-emerald-400 to-teal-500' },
  { key: 'exercise', label: 'Berolahraga', icon: '⚽', color: 'from-blue-400 to-cyan-500' },
  { key: 'healthyFood', label: 'Makan Sehat', icon: '🥗', color: 'from-green-400 to-lime-500' },
  { key: 'study', label: 'Gemar Belajar', icon: '📚', color: 'from-indigo-400 to-purple-500' },
  { key: 'social', label: 'Bermasyarakat', icon: '🤝', color: 'from-pink-400 to-rose-500' },
  { key: 'sleepTime', label: 'Tidur Malam', icon: '😴', color: 'from-slate-600 to-slate-800' },
];

const PRAYERS = ['Subuh', 'Dzuhur', 'Ashar', 'Maghrib', 'Isya'];

// Konfigurasi waktu sholat (Format Jam Desimal, misal 15.5 = 15:30)
const PRAYER_WINDOWS: { [key: string]: { start: number; end: number } } = {
  Subuh: { start: 4, end: 6 },       // 04:00 - 06:00
  Dzuhur: { start: 11.5, end: 15 },  // 11:30 - 15:00
  Ashar: { start: 15, end: 17.75 },  // 15:00 - 17:45
  Maghrib: { start: 17.75, end: 19 },// 17:45 - 19:00
  Isya: { start: 19, end: 24 }       // 19:00 - 23:59
};

const INITIAL_FORM_STATE = {
  date: '',
  wakeTime: '',
  ibadah: '',
  worship: '',
  exercise: '',
  healthyFood: '',
  study: '',
  social: '',
  sleepTime: '',
};

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ student, initialHomeroomTeacher }) => {
  const [activeTab, setActiveTab] = useState<'form' | 'history'>('form');
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false); // State for success animation
  const [homeroomTeacher, setHomeroomTeacher] = useState(initialHomeroomTeacher || '');

  // Modal State for Worship
  const [showPrayerModal, setShowPrayerModal] = useState(false);
  const [worshipDetails, setWorshipDetails] = useState<{ [key: string]: string }>({
    Subuh: '',
    Dzuhur: '',
    Ashar: '',
    Maghrib: '',
    Isya: ''
  });

  // Form States
  const [formData, setFormData] = useState({
    ...INITIAL_FORM_STATE,
    date: new Date().toISOString().split('T')[0]
  });

  // Load draft from localStorage on mount
  useEffect(() => {
    const savedDraft = localStorage.getItem(`draft_data_${student.name}`);
    if (savedDraft) {
      const parsedData = JSON.parse(savedDraft);
      // Merge with existing state to ensure all fields exist (handling schema updates)
      setFormData(prev => ({ ...prev, ...parsedData }));
      
      // Parse worship string back to object if exists
      // Format expected: "Subuh (05:00), Dzuhur (12:00)"
      if (parsedData.worship) {
        const newDetails = { ...worshipDetails };
        const parts = parsedData.worship.split(', ');
        parts.forEach((part: string) => {
          const match = part.match(/^(\w+)\s\(([\d:]+)\)$/);
          if (match) {
            newDetails[match[1]] = match[2];
          }
        });
        setWorshipDetails(newDetails);
      }
    }
    
    // Load student entries
    const allEntries = JSON.parse(localStorage.getItem('journal_entries') || '[]');
    const studentEntries = allEntries.filter((e: JournalEntry) => e.studentName === student.name);
    setEntries(studentEntries.sort((a: JournalEntry, b: JournalEntry) => b.timestamp - a.timestamp));
    
    // Attempt to auto-fill homeroom teacher from previous entry OR prop
    if (initialHomeroomTeacher) {
        setHomeroomTeacher(initialHomeroomTeacher);
    } else if (studentEntries.length > 0) {
      setHomeroomTeacher(studentEntries[0].homeroomTeacher);
    }
  }, [student.name, initialHomeroomTeacher]);

  // Save draft to localStorage whenever formData changes
  useEffect(() => {
    localStorage.setItem(`draft_data_${student.name}`, JSON.stringify(formData));
  }, [formData, student.name]);

  // Check if journal for selected date already exists
  const isDateSubmitted = entries.some(e => e.date === formData.date);

  // NOTIFICATION LOGIC
  useEffect(() => {
    if (!("Notification" in window)) return;

    // Only notify if not submitted yet for today
    if (!isDateSubmitted && formData.date === new Date().toISOString().split('T')[0]) {
      const storageKey = `notified_${student.name}_${formData.date}`;
      const hasNotified = sessionStorage.getItem(storageKey);

      if (!hasNotified) {
        const sendNotification = () => {
          new Notification("⏰ Jangan Lupa Isi Jurnal!", {
            body: `Halo ${student.name}, ayo catat kebiasaan hebatmu hari ini! Semangat!`,
            icon: "https://cdn-icons-png.flaticon.com/512/3237/3237472.png", // Generic icon or placeholder
            tag: "journal-reminder" // Prevents stacking multiple notifications
          });
          sessionStorage.setItem(storageKey, "true");
        };

        if (Notification.permission === "granted") {
          sendNotification();
        } else if (Notification.permission !== "denied") {
          Notification.requestPermission().then((permission) => {
            if (permission === "granted") {
              sendNotification();
            }
          });
        }
      }
    }
  }, [isDateSubmitted, student.name, formData.date]);

  // Helper untuk cek status waktu sholat
  const getPrayerStatus = (prayer: string): { allowed: boolean; statusText: string } => {
    // Jika tanggal yang dipilih BUKAN hari ini, kita asumsikan bebas input (backdate) atau disable semua? 
    // Requirement minta: "jika belum waktunya... tidak bisa diklik". Ini biasanya konteks hari ini.
    // Kita asumsikan validasi ini ketat untuk pengisian hari ini.
    
    const inputDate = new Date(formData.date);
    const today = new Date();
    const isToday = inputDate.toDateString() === today.toDateString();

    if (!isToday) {
       // Jika mengisi tanggal lampau, kita izinkan saja (atau mau di blokir juga?)
       // Untuk amannya dan UX logis, jika backdate biasanya boleh diisi.
       // Tapi jika prompt bilang "waktu terlewat tidak bisa", mungkin maksudnya strict realtime checking.
       // Mari kita buat strict untuk hari ini saja.
       return { allowed: true, statusText: '' }; 
    }

    const currentHour = today.getHours();
    const currentMinute = today.getMinutes();
    const currentTime = currentHour + (currentMinute / 60);
    const window = PRAYER_WINDOWS[prayer];

    if (!window) return { allowed: true, statusText: '' };

    if (currentTime < window.start) {
      return { allowed: false, statusText: 'Belum Waktunya' };
    }
    if (currentTime > window.end) {
      // Kecuali sudah diisi sebelumnya, maka statusnya 'Selesai' (ditangani di UI render)
      return { allowed: false, statusText: 'Terlewat' };
    }

    return { allowed: true, statusText: 'Waktunya Sholat' };
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleHabitClick = (field: keyof typeof formData) => {
    // Special handling for worship/prayer
    if (field === 'worship') {
      setShowPrayerModal(true);
      return;
    }

    // Jika mengisi 'ibadah' (umum), pastikan 'worship' (sholat) kosong, walau UI sudah menyembunyikan.
    // Ini guard clause tambahan.
    if (field === 'ibadah') {
      setFormData(prev => ({ ...prev, worship: '', [field]: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace('.', ':') }));
      return;
    }

    // If already has value, do not allow second click (per requirement)
    if (formData[field]) return;

    const now = new Date();
    const timeString = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace('.', ':');
    
    setFormData(prev => ({ ...prev, [field]: timeString }));
  };

  const handlePrayerClick = (prayerName: string) => {
    if (worshipDetails[prayerName]) return; // Prevent double click

    const now = new Date();
    const timeString = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace('.', ':');
    
    const updatedDetails = { ...worshipDetails, [prayerName]: timeString };
    setWorshipDetails(updatedDetails);

    // Update the main formData string
    // Format: "Subuh (05:00), Dzuhur (12:30)"
    const worshipString = Object.entries(updatedDetails)
      .filter(([_, time]) => time !== '')
      .map(([name, time]) => `${name} (${time})`)
      .join(', ');

    // Saat mengisi sholat, reset 'ibadah' menjadi kosong
    setFormData(prev => ({ ...prev, worship: worshipString, ibadah: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!homeroomTeacher) {
      alert("Mohon isi Nama Guru Wali");
      return;
    }

    // Optional: Check if at least some habits are filled
    const habitsFilled = Object.entries(formData).filter(([key, val]) => key !== 'date' && val !== '').length;
    if (habitsFilled < 3) {
      if (!confirm("Kamu baru mengisi sedikit kebiasaan. Yakin ingin mengirim jurnal sekarang?")) return;
    }

    setLoading(true);

    const newEntry: JournalEntry = {
      id: crypto.randomUUID(),
      studentName: student.name,
      studentClass: student.classRoom,
      homeroomTeacher,
      timestamp: Date.now(),
      ...formData
    };

    // Get AI Feedback
    try {
      const feedback = await getJournalFeedback(newEntry);
      newEntry.aiFeedback = feedback;
    } catch (err) {
      newEntry.aiFeedback = "Gagal memuat feedback AI, tapi data tersimpan!";
    }

    // Save to LocalStorage
    const allEntries = JSON.parse(localStorage.getItem('journal_entries') || '[]');
    localStorage.setItem('journal_entries', JSON.stringify([...allEntries, newEntry]));

    // Update State
    setEntries(prev => [newEntry, ...prev]);
    
    // Clear Draft
    setFormData({
      ...INITIAL_FORM_STATE,
      date: new Date().toISOString().split('T')[0]
    });
    setWorshipDetails({ Subuh: '', Dzuhur: '', Ashar: '', Maghrib: '', Isya: '' });
    localStorage.removeItem(`draft_data_${student.name}`);

    // Trigger Success Animation
    setIsSuccess(true);

    setTimeout(() => {
      setIsSuccess(false);
      alert("Jurnal berhasil dikirim ke Guru! 🌟");
      setLoading(false);
      setActiveTab('history');
    }, 800);
  };

  return (
    <div className="space-y-6 animate-fade-in-up relative">
      {/* PRAYER MODAL */}
      {showPrayerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowPrayerModal(false)}></div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-6 w-full max-w-sm relative z-10 animate-fade-in-up border border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                <span className="mr-2">🕌</span> Pilih Waktu Sholat
              </h3>
              <button 
                onClick={() => setShowPrayerModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
            
            <div className="grid gap-3">
              {PRAYERS.map(prayer => {
                const isDone = !!worshipDetails[prayer];
                const { allowed, statusText } = getPrayerStatus(prayer);
                
                // Button disabled logic: Disabled if already done OR not allowed (too early/late)
                const isDisabled = isDone || !allowed;

                return (
                  <button
                    key={prayer}
                    onClick={() => handlePrayerClick(prayer)}
                    disabled={isDisabled}
                    className={`
                      w-full p-4 rounded-xl flex justify-between items-center transition-all border
                      ${isDone 
                        ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800 cursor-default' 
                        : !allowed 
                          ? 'bg-gray-100 dark:bg-gray-700/50 text-gray-400 dark:text-gray-500 border-gray-200 dark:border-gray-700 cursor-not-allowed'
                          : 'bg-white dark:bg-gray-700 hover:bg-blue-50 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-100 border-gray-200 dark:border-gray-600 shadow-sm'
                      }
                    `}
                  >
                    <span className="font-bold">{prayer}</span>
                    {isDone ? (
                      <span className="text-sm font-mono bg-white/50 px-2 py-1 rounded">
                        {worshipDetails[prayer]}
                      </span>
                    ) : (
                      <span className={`text-xs px-2 py-1 rounded-full ${!allowed ? 'bg-gray-200 dark:bg-gray-600' : 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300'}`}>
                        {statusText || 'Check-in'}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
            
            <button 
              onClick={() => setShowPrayerModal(false)}
              className="mt-6 w-full py-3 bg-primary text-white font-bold rounded-xl shadow-lg hover:bg-blue-600 transition-colors"
            >
              Selesai & Tutup
            </button>
          </div>
        </div>
      )}

      <div className="bg-gradient-to-r from-primary to-blue-600 rounded-2xl p-6 text-white shadow-lg flex flex-col md:flex-row justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Halo, {student.name} <span className="inline-block animate-wave origin-bottom-right">👋</span></h2>
          <p className="opacity-90">Kelas {student.classRoom.split('-')[0]} - SMPN 110 JAKARTA</p>
        </div>
        <div className="mt-4 md:mt-0">
          <p className="text-sm bg-white/20 px-4 py-2 rounded-full font-medium backdrop-blur-sm">
            ✨ Jadilah Anak Indonesia Hebat!
          </p>
        </div>
      </div>

      <div className="flex space-x-2 border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
        <button
          onClick={() => setActiveTab('form')}
          className={`pb-2 px-4 whitespace-nowrap font-medium transition-colors ${
            activeTab === 'form' 
              ? 'border-b-2 border-primary text-primary' 
              : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
          }`}
        >
          📝 Isi Jurnal Hari Ini
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`pb-2 px-4 whitespace-nowrap font-medium transition-colors ${
            activeTab === 'history' 
              ? 'border-b-2 border-primary text-primary' 
              : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
          }`}
        >
          📚 Riwayat
        </button>
      </div>

      {activeTab === 'form' && (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
          <div className="space-y-8">
            
            {/* Reminder Banner with Animations */}
            {!isDateSubmitted && (
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 p-4 rounded-r-lg flex items-start space-x-3">
                <span className="text-xl animate-wiggle origin-top">🔔</span>
                <div className="animate-pulse-slow">
                  <h4 className="text-sm font-bold text-yellow-800 dark:text-yellow-200">Pengingat Harian</h4>
                  <p className="text-xs text-yellow-700 dark:text-yellow-300 mt-1">
                    Jangan lupa mencatat kebiasaan baikmu hari ini ya! Konsistensi adalah kunci kesuksesan.
                  </p>
                </div>
              </div>
            )}

            {/* Header Inputs Section */}
            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-100 dark:border-blue-800/50">
              <h3 className="text-lg font-bold text-blue-800 dark:text-blue-300 mb-4 flex items-center">
                <span className="bg-blue-200 dark:bg-blue-800 text-blue-800 dark:text-blue-100 p-1 rounded mr-2 text-sm">1</span> 
                Identitas Jurnal
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Nama Guru Wali</label>
                  <input
                    type="text"
                    disabled
                    value={homeroomTeacher}
                    className="w-full p-2.5 rounded-lg border border-gray-200 bg-gray-100 text-gray-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-400 cursor-not-allowed"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Nama Siswa</label>
                  <input
                    type="text"
                    disabled
                    value={student.name}
                    className="w-full p-2.5 rounded-lg border border-gray-200 bg-gray-100 text-gray-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-400 cursor-not-allowed"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Tanggal</label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full p-2.5 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {isDateSubmitted ? (
              <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-8 rounded-r-xl shadow-sm flex flex-col items-center justify-center text-center space-y-4 animate-fade-in">
                <div className="p-4 bg-green-100 dark:bg-green-800 rounded-full">
                  <span className="text-5xl">✅</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-green-800 dark:text-green-200">Jurnal Sudah Terkirim!</h3>
                  <p className="text-green-700 dark:text-green-300 mt-2 max-w-md mx-auto">
                    Terima kasih, kamu sudah mengisi dan mengirim jurnal untuk tanggal <span className="font-bold bg-green-200 dark:bg-green-800 px-2 py-0.5 rounded text-green-900 dark:text-white">{formData.date}</span>.
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                    Lihat detailnya di tab <strong>Riwayat</strong> atau pilih tanggal lain jika ingin mengisi jurnal yang terlewat.
                  </p>
                </div>
              </div>
            ) : (
              <>
                {/* Habit Buttons Grid */}
                <div className="animate-fade-in">
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center">
                    <span className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 p-1 rounded mr-2 text-sm">2</span> 
                    Check-in Kebiasaan
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                    Klik tombol di bawah ini saat kamu melakukan kebiasaan baik. Waktu akan tercatat otomatis!
                  </p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {HABIT_CONFIG.map((habit) => {
                      // MUTUAL EXCLUSION LOGIC
                      // Jika 'ibadah' (general) sudah diisi, sembunyikan tombol 'worship' (sholat)
                      if (habit.key === 'worship' && formData.ibadah) return null;
                      // Jika 'worship' (sholat) sudah diisi (ada data dalam string), sembunyikan tombol 'ibadah'
                      if (habit.key === 'ibadah' && formData.worship) return null;

                      const isDone = !!formData[habit.key as keyof typeof formData];
                      // Special logic for worship display: show count
                      const worshipCount = habit.key === 'worship' 
                        ? Object.values(worshipDetails).filter(Boolean).length 
                        : 0;
                        
                      return (
                        <button
                          key={habit.key}
                          type="button"
                          onClick={() => handleHabitClick(habit.key as keyof typeof formData)}
                          disabled={isDone && habit.key !== 'worship'} // Worship always clickable to add more prayers
                          className={`
                            relative overflow-hidden p-4 rounded-xl shadow-md transition-all duration-300 flex flex-col items-center justify-center min-h-[140px] border-2
                            ${(isDone && habit.key !== 'worship')
                              ? 'bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 cursor-not-allowed grayscale' 
                              : `bg-gradient-to-br ${habit.color} border-transparent hover:scale-105 hover:shadow-xl cursor-pointer`
                            }
                          `}
                        >
                          <span className="text-4xl mb-2 filter drop-shadow-sm">{habit.icon}</span>
                          <span className={`font-bold text-center ${isDone && habit.key !== 'worship' ? 'text-gray-500 dark:text-gray-400' : 'text-white'}`}>
                            {habit.label}
                          </span>
                          
                          {/* Worship Logic */}
                          {habit.key === 'worship' ? (
                            worshipCount > 0 ? (
                              <div className="mt-2 px-3 py-1 bg-white/20 text-white text-sm font-bold rounded-full flex items-center">
                                {worshipCount}/5 Selesai
                              </div>
                            ) : (
                              <span className="mt-2 text-xs text-white/80 bg-black/20 px-2 py-1 rounded-full">
                                Pilih Sholat
                              </span>
                            )
                          ) : (
                            /* Standard Logic */
                            isDone ? (
                               <div className="mt-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm font-bold rounded-full flex items-center">
                                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                 </svg>
                                 {formData[habit.key as keyof typeof formData]}
                               </div>
                            ) : (
                              <span className="mt-2 text-xs text-white/80 bg-black/20 px-2 py-1 rounded-full">
                                Klik untuk Catat
                              </span>
                            )
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-8 border-t border-gray-100 dark:border-gray-700 pt-6 flex justify-end animate-fade-in">
                  <button
                    type="submit"
                    disabled={loading || isSuccess}
                    className={`w-full md:w-auto px-8 py-3 rounded-lg text-white font-bold shadow-lg transition-all duration-300 transform ${
                      isSuccess
                        ? 'bg-green-500 scale-110 shadow-green-200'
                        : loading 
                          ? 'bg-gray-400 cursor-not-allowed' 
                          : 'bg-gradient-to-r from-primary to-blue-600 hover:to-blue-700 hover:scale-[1.02]'
                    }`}
                  >
                    {isSuccess ? 'Terkirim! ✨' : (loading ? 'Sedang Mengirim...' : 'Kirim Data ke Guru 🚀')}
                  </button>
                </div>
              </>
            )}

          </div>
        </form>
      )}

      {activeTab === 'history' && (
        <div className="space-y-6">
          <div className="grid gap-4">
            {entries.length === 0 ? (
              <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700">
                <div className="text-4xl mb-3">📝</div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">Belum ada jurnal</h3>
                <p className="text-gray-500">Yuk mulai isi kebiasaan baikmu hari ini!</p>
              </div>
            ) : (
              entries.map((entry) => (
                <div key={entry.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow">
                  <div className="bg-gray-50 dark:bg-700/50 p-4 flex flex-col md:flex-row justify-between md:items-center border-b border-gray-100 dark:border-gray-700 gap-2">
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary/10 text-primary p-2 rounded-lg font-bold text-lg text-center min-w-[50px]">
                        {new Date(entry.date).getDate()}
                      </div>
                      <div>
                        <div className="font-bold text-gray-800 dark:text-white">
                          {new Date(entry.date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long' })}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          Guru Wali: <span className="font-medium text-gray-700 dark:text-gray-300">{entry.homeroomTeacher}</span>
                        </div>
                      </div>
                    </div>
                    {entry.aiFeedback && (
                      <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full border border-green-200 self-start md:self-center font-medium">
                        ✨ Feedback AI Tersedia
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-4 text-sm text-gray-600 dark:text-gray-300">
                      <div><span className="block text-xs uppercase tracking-wide font-bold text-gray-400 mb-1">Bangun</span>{entry.wakeTime || '-'}</div>
                      
                      {/* Merged Display for History */}
                      <div className="col-span-2 md:col-span-1">
                        <span className="block text-xs uppercase tracking-wide font-bold text-gray-400 mb-1">
                          {entry.ibadah ? 'Beribadah' : 'Sholat 5 Waktu'}
                        </span>
                        <span className="text-xs font-medium">
                           {entry.ibadah || entry.worship || '-'}
                        </span>
                      </div>

                      <div><span className="block text-xs uppercase tracking-wide font-bold text-gray-400 mb-1">Olahraga</span>{entry.exercise || '-'}</div>
                      <div><span className="block text-xs uppercase tracking-wide font-bold text-gray-400 mb-1">Makan Sehat</span>{entry.healthyFood || '-'}</div>
                      <div><span className="block text-xs uppercase tracking-wide font-bold text-gray-400 mb-1">Belajar</span>{entry.study || '-'}</div>
                      <div><span className="block text-xs uppercase tracking-wide font-bold text-gray-400 mb-1">Sosial</span>{entry.social || '-'}</div>
                      <div><span className="block text-xs uppercase tracking-wide font-bold text-gray-400 mb-1">Tidur</span>{entry.sleepTime || '-'}</div>
                    </div>
                    {entry.aiFeedback && (
                      <div className="mt-5 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border border-blue-100 dark:border-blue-800/50 relative">
                        <div className="absolute -top-3 left-4 bg-white dark:bg-gray-800 px-2 text-xl">🤖</div>
                        <p className="text-sm italic text-gray-700 dark:text-gray-300 pt-2 leading-relaxed">
                          "{entry.aiFeedback}"
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};