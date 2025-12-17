import React, { useState, useEffect, useMemo } from 'react';
import { Layout } from './components/Layout';
import { StudentDashboard } from './components/StudentDashboard';
import { TeacherDashboard } from './components/TeacherDashboard';
import { 
  STUDENTS_DB, 
  ViewState, 
  Student,
  HOMEROOM_TEACHERS,
  HomeroomTeacher
} from './types';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [viewState, setViewState] = useState<ViewState>(ViewState.LOGIN);
  const [currentUser, setCurrentUser] = useState<Student | null>(null);
  const [currentTeacher, setCurrentTeacher] = useState<HomeroomTeacher | null>(null);
  
  // Login Form States
  const [selectedUserType, setSelectedUserType] = useState<'STUDENT' | 'TEACHER'>('STUDENT');
  const [selectedHomeroomTeacher, setSelectedHomeroomTeacher] = useState<string>('');
  const [selectedStudentName, setSelectedStudentName] = useState<string>('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    // Check system preference, default to dark for elegance if preferred
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }
  }, []);

  // Filter students based on selected homeroom teacher (Only for Student Login)
  const filteredStudents = useMemo(() => {
    if (selectedUserType !== 'STUDENT' || !selectedHomeroomTeacher) return [];
    
    const teacher = HOMEROOM_TEACHERS.find(t => t.name === selectedHomeroomTeacher);
    if (!teacher) return STUDENTS_DB; 

    return STUDENTS_DB.filter(s => s.classRoom === teacher.classRoom);
  }, [selectedHomeroomTeacher, selectedUserType]);

  const toggleTheme = () => setDarkMode(!darkMode);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (selectedUserType === 'TEACHER') {
      // Teacher Login Logic
      if (!selectedHomeroomTeacher) {
        setError('Silakan pilih nama Bapak/Ibu Guru terlebih dahulu.');
        return;
      }
      
      const teacher = HOMEROOM_TEACHERS.find(t => t.name === selectedHomeroomTeacher);
      
      if (teacher && teacher.password === password) {
        setCurrentTeacher(teacher);
        setViewState(ViewState.TEACHER_DASHBOARD);
      } else {
        setError('Password Guru salah!');
      }

    } else {
      // Student Login Logic
      if (!selectedHomeroomTeacher) {
         setError('Pilih Guru Wali terlebih dahulu');
         return;
      }
      if (!selectedStudentName) {
        setError('Pilih nama siswa terlebih dahulu');
        return;
      }
      
      const student = STUDENTS_DB.find(s => s.name === selectedStudentName);
      if (student && student.password === password) {
        setCurrentUser(student);
        setViewState(ViewState.STUDENT_DASHBOARD);
      } else {
        setError('Password siswa salah!');
      }
    }
  };

  const handleLogout = () => {
    // If on login page, treat as "Exit/Reset App"
    if (viewState === ViewState.LOGIN) {
      window.location.reload();
      return;
    }

    // Normal logout for logged in users
    setCurrentUser(null);
    setCurrentTeacher(null);
    setViewState(ViewState.LOGIN);
    setPassword('');
    setSelectedStudentName('');
    setSelectedHomeroomTeacher('');
    setError('');
  };

  const handleUserTypeChange = (type: 'STUDENT' | 'TEACHER') => {
    setSelectedUserType(type);
    setError('');
    // Reset selection fields
    setSelectedHomeroomTeacher('');
    setSelectedStudentName('');
    setPassword('');
  };

  // Logic to determine visibility of fields
  const showStudentSelect = selectedUserType === 'STUDENT' && selectedHomeroomTeacher !== '';
  const showPasswordSection = 
    (selectedUserType === 'TEACHER' && selectedHomeroomTeacher !== '') || 
    (selectedUserType === 'STUDENT' && selectedHomeroomTeacher !== '' && selectedStudentName !== '');

  // Render Login View
  const renderLogin = () => (
    <div className="flex items-center justify-center min-h-[80vh]">
      {/* Updated Card: GLOWING BORDER EFFECT */}
      <div className="w-full max-w-md bg-slate-100/90 dark:bg-black/80 backdrop-blur-2xl rounded-3xl p-8 relative overflow-hidden transition-all duration-500 border border-white/60 dark:border-sky-500/50 shadow-[0_0_20px_rgba(14,165,233,0.3)] dark:shadow-[0_0_50px_rgba(14,165,233,0.5)]">
        {/* Decorative elements - softer */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary opacity-80"></div>
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 dark:bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-secondary/20 dark:bg-secondary/10 rounded-full blur-3xl"></div>

        <div className="text-center mb-8 relative z-10">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2 tracking-tight">Selamat Datang <span className="inline-block animate-wave origin-bottom-right">👋</span></h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Jurnal 7 Kebiasaan Anak Indonesia Hebat</p>
        </div>

        {/* ELEGANT SEGMENTED CONTROL MENU */}
        <div className="grid grid-cols-2 gap-2 p-1.5 mb-8 bg-slate-200/50 dark:bg-black/40 rounded-2xl backdrop-blur-md border border-white/20 dark:border-white/5 relative z-10">
          <button
            onClick={() => handleUserTypeChange('STUDENT')}
            className={`relative flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 group ${
              selectedUserType === 'STUDENT' 
                ? 'bg-white dark:bg-slate-800 text-primary shadow-lg shadow-sky-500/20 scale-[1.02] ring-1 ring-black/5' 
                : 'text-gray-500 dark:text-gray-400 hover:bg-white/40 dark:hover:bg-white/5 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            <svg className={`w-5 h-5 transition-colors ${selectedUserType === 'STUDENT' ? 'text-primary' : 'text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
            </svg>
            <span>SISWA</span>
          </button>
          <button
            onClick={() => handleUserTypeChange('TEACHER')}
            className={`relative flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 group ${
              selectedUserType === 'TEACHER' 
                ? 'bg-white dark:bg-slate-800 text-secondary shadow-lg shadow-violet-500/20 scale-[1.02] ring-1 ring-black/5' 
                : 'text-gray-500 dark:text-gray-400 hover:bg-white/40 dark:hover:bg-white/5 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            <svg className={`w-5 h-5 transition-colors ${selectedUserType === 'TEACHER' ? 'text-secondary' : 'text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>GURU</span>
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-5 relative z-10">
          {/* STEP 1: Homeroom Teacher Selection */}
          <div className="space-y-1.5 animate-fade-in">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">
              {selectedUserType === 'STUDENT' ? '1. Pilih Guru Wali' : '1. Pilih Nama Bapak/Ibu Guru'}
            </label>
            <div className="relative">
              <select
                value={selectedHomeroomTeacher}
                onChange={(e) => {
                  setSelectedHomeroomTeacher(e.target.value);
                  setSelectedStudentName(''); // Reset student when teacher changes
                  setPassword(''); // Reset password
                }}
                className="w-full p-3.5 pl-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/70 dark:bg-black/20 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary focus:bg-white dark:focus:bg-black/40 outline-none transition-all appearance-none backdrop-blur-sm"
                required
              >
                <option value="" className="dark:bg-slate-900">
                  {selectedUserType === 'STUDENT' ? '-- Cari Nama Guru Wali --' : '-- Pilih Nama Anda --'}
                </option>
                {HOMEROOM_TEACHERS.map((t) => (
                  <option key={t.name} value={t.name} className="dark:bg-slate-900">
                    {t.name}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-gray-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
          </div>

          {/* STEP 2: Student Name Selection (Sequential) */}
          {showStudentSelect && (
            <div className="space-y-1.5 animate-fade-in-up">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">
                2. Pilih Nama Siswa
              </label>
              <div className="relative">
                <select
                  value={selectedStudentName}
                  onChange={(e) => {
                    setSelectedStudentName(e.target.value);
                    setPassword(''); // Reset password when student changes
                  }}
                  className="w-full p-3.5 pl-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/70 dark:bg-black/20 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary focus:bg-white dark:focus:bg-black/40 outline-none transition-all appearance-none backdrop-blur-sm"
                  required
                >
                  <option value="" className="dark:bg-slate-900">
                    -- Cari Nama Kamu --
                  </option>
                  {filteredStudents.map((student) => (
                    <option key={student.name} value={student.name} className="dark:bg-slate-900">
                      {student.name}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-gray-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Password & Button (Sequential) */}
          {showPasswordSection && (
            <div className="space-y-5 animate-fade-in-up">
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">
                  {selectedUserType === 'STUDENT' ? '3. Password' : '2. Password'}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan Password..."
                  className="w-full p-3.5 pl-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/70 dark:bg-black/20 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary focus:bg-white dark:focus:bg-black/40 outline-none transition-all backdrop-blur-sm"
                  required
                />
              </div>

              {error && (
                <div className="p-4 bg-red-50/80 dark:bg-red-900/10 border border-red-200 dark:border-red-500/30 text-red-600 dark:text-red-300 rounded-xl text-sm flex items-center shadow-sm animate-fade-in">
                  <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                  {error}
                </div>
              )}

              <button
                type="submit"
                className={`w-full py-4 rounded-xl font-bold text-white shadow-lg shadow-blue-500/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
                  selectedUserType === 'STUDENT' 
                    ? 'bg-gradient-to-r from-primary to-blue-600 hover:to-blue-700' 
                    : 'bg-gradient-to-r from-secondary to-violet-600 hover:to-violet-700'
                }`}
              >
                Masuk Sekarang 🚀
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );

  const getPageTitle = () => {
    if (viewState === ViewState.LOGIN) return "Halaman Login";
    if (viewState === ViewState.STUDENT_DASHBOARD) return "Area Siswa";
    if (viewState === ViewState.TEACHER_DASHBOARD && currentTeacher) return "Dashboard Guru Wali";
    return "Area Guru";
  };

  return (
    <Layout
      darkMode={darkMode}
      toggleTheme={toggleTheme}
      title={getPageTitle()}
      user={
        viewState === ViewState.STUDENT_DASHBOARD && currentUser ? currentUser.name : 
        (viewState === ViewState.TEACHER_DASHBOARD && currentTeacher ? `Bpk/Ibu ${currentTeacher.name}` : undefined)
      }
      onLogout={viewState === ViewState.LOGIN ? undefined : handleLogout}
    >
      {viewState === ViewState.LOGIN && renderLogin()}
      {viewState === ViewState.STUDENT_DASHBOARD && currentUser && (
        <StudentDashboard 
          student={currentUser} 
          initialHomeroomTeacher={selectedHomeroomTeacher}
        />
      )}
      {viewState === ViewState.TEACHER_DASHBOARD && currentTeacher && (
        <TeacherDashboard currentTeacher={currentTeacher} />
      )}
    </Layout>
  );
}