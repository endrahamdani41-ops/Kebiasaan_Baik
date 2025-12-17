
// Data definitions
export interface Student {
  name: string;
  classRoom: string;
  password: string;
}

export interface HomeroomTeacher {
  name: string;
  classRoom: string;
  password: string;
}

export interface JournalEntry {
  id: string;
  studentName: string;
  studentClass: string;
  homeroomTeacher: string;
  date: string; // YYYY-MM-DD
  wakeTime: string;
  ibadah: string;
  worship: string;
  exercise: string;
  healthyFood: string;
  study: string;
  social: string;
  sleepTime: string;
  aiFeedback?: string;
  timestamp: number;
}

export const HOMEROOM_TEACHERS: HomeroomTeacher[] = [
  { name: "Sunardi, M.Pd.", classRoom: "7A-1", password: "guru7a1" },
  { name: "Asril Yansah, S.Pd.", classRoom: "7B", password: "guru7b" },
  { name: "Suningsih, S.Pd.", classRoom: "7A-3", password: "guru7a3" },
  { name: "Ria Fitriana Sari, S.Pd.", classRoom: "7A-4", password: "guru7a4" },
  { name: "Bahrul Ulum, S.Pd.", classRoom: "7A-5", password: "guru7a5" },
];

export enum ViewState {
  LOGIN = 'LOGIN',
  STUDENT_DASHBOARD = 'STUDENT_DASHBOARD',
  TEACHER_DASHBOARD = 'TEACHER_DASHBOARD',
}

export const STUDENTS_DB: Student[] = [
  // KELOMPOK 1 - Sunardi, M.Pd. (Sorted Alphabetically)
  { name: "Abdul Fatah Nasution", classRoom: "7A-1", password: "7A01" },
  { name: "Abdurrahman Alfarizi", classRoom: "7A-1", password: "7A02" },
  { name: "Adda Kaayuan Aulia Cakra Nirmala", classRoom: "7A-1", password: "7A03" },
  { name: "Ahmad Fachri Firmansyah", classRoom: "7A-1", password: "7A04" },
  { name: "Ainnur Fadzillah", classRoom: "7A-1", password: "7A05" },
  { name: "Aishavira Salsabila", classRoom: "7A-1", password: "7A06" },
  { name: "Ardhyastha Prasetya", classRoom: "7A-1", password: "7A07" },
  { name: "Azka Ibrahim", classRoom: "7A-1", password: "7A08" },
  { name: "Carissa Alya Ferica", classRoom: "7A-1", password: "7A09" },
  { name: "Charissa Aglessia Putri", classRoom: "7A-1", password: "7A10" },
  { name: "Dimas Putra Setiawan", classRoom: "7A-1", password: "7A11" },
  { name: "Emira Khairunisa", classRoom: "7A-1", password: "7A12" },
  { name: "Fitri Yaumi", classRoom: "7A-1", password: "7A13" },
  { name: "Gagah Adhi Prakoso", classRoom: "7A-1", password: "7A14" },
  { name: "Janetha Putri Adellia", classRoom: "7A-1", password: "7A15" },
  { name: "Kahla Ghaisa Shiba", classRoom: "7A-1", password: "7A16" },
  { name: "Kimiko Azura Yusell", classRoom: "7A-1", password: "7A17" },
  { name: "Lolita Aurora Hadi", classRoom: "7A-1", password: "7A111" },
  { name: "Mahira Handayani", classRoom: "7A-1", password: "7A112" },
  { name: "Muhamad Rizki", classRoom: "7A-1", password: "7A113" },
  { name: "Muhammad Alim Raafi", classRoom: "7A-1", password: "7A114" },
  { name: "Muhammad Erlangga Syaqib", classRoom: "7A-1", password: "7A115" },
  { name: "Muhammad Fadhil Arsyad", classRoom: "7A-1", password: "7A18" },

  // KELOMPOK 2 - Asril Yansah, S.Pd. (Muhammad Fareez - Khalifah Ramadhany)
  { name: "Muhammad Fareez Pratama", classRoom: "7A-2", password: "7A19" },
  { name: "Muhammad Nizam", classRoom: "7A-2", password: "7A20" },
  { name: "Nalendra Zaki Mubarak", classRoom: "7A-2", password: "7A21" },
  { name: "Naysyilla Innayah", classRoom: "7A-2", password: "7A22" },
  { name: "Pricellia Fauziah", classRoom: "7A-2", password: "7A23" },
  { name: "Randhika Rezky Wahyudi", classRoom: "7A-2", password: "7A24" },
  { name: "Sabian Fataya Adam Nugraha", classRoom: "7A-2", password: "7A25" },
  { name: "Satria Cahya Anggara", classRoom: "7A-2", password: "7A26" },
  { name: "Tania Putri Christvie", classRoom: "7A-2", password: "7A27" },
  { name: "Tri Yusuf Jamal Ludin", classRoom: "7A-2", password: "7A28" },
  { name: "Usamah", classRoom: "7A-2", password: "7A29" },
  { name: "Zahfa Syachqilia", classRoom: "7A-2", password: "7A30" },
  { name: "Athaya Khansa Batubara", classRoom: "7B", password: "7B31" },
  { name: "Azri Sani Athallah", classRoom: "7B", password: "7B32" },
  { name: "Bima Ramadaska Nurzafran", classRoom: "7B", password: "7B33" },
  { name: "Fakhirah Salwa Nabila Hakim", classRoom: "7B", password: "7B34" },
  { name: "Hanyya Mirfa Fadli", classRoom: "7B", password: "7B35" },
  { name: "Humairah Aulia Ramadhani Hilmi", classRoom: "7B", password: "7B36" },
  { name: "Irfan Prasetya", classRoom: "7B", password: "7B37" },
  { name: "Jibran Nararya Putra", classRoom: "7B", password: "7B38" },
  { name: "Kanzania Zievara Akhmad", classRoom: "7B", password: "7B39" },
  { name: "Kayla Mantika Hermansyah", classRoom: "7B", password: "7B40" },
  { name: "Khalifah Ramadhany", classRoom: "7B", password: "7B41" },

  // KELOMPOK 3 - Suningsih, S.Pd. (Michael Rahman - Zaky Alfaridzi)
  { name: "Michael Rahman Manoppo", classRoom: "7A-3", password: "7A42" },
  { name: "Mikayla Al Rasyid Febriana", classRoom: "7A-3", password: "7A43" },
  { name: "Muhamad Latif Albany Pasaribu", classRoom: "7A-3", password: "7A44" },
  { name: "Muhamad Rizky Alfadillah", classRoom: "7A-3", password: "7A45" },
  { name: "Muhammad Azzam Raziq", classRoom: "7A-3", password: "7A46" },
  { name: "Muhammad Daffa Alfarizki", classRoom: "7A-3", password: "7A47" },
  { name: "Muhammad Syailendra Ibrahim", classRoom: "7A-3", password: "7A48" },
  { name: "Nadia Alanna Irawan", classRoom: "7A-3", password: "7A49" },
  { name: "Napsah Djunaidi", classRoom: "7A-3", password: "7A50" },
  { name: "Nova Zara Pramudita", classRoom: "7A-3", password: "7A51" },
  { name: "Noval Ahmad Dhani", classRoom: "7A-3", password: "7A52" },
  { name: "Rahmania Azzahra", classRoom: "7A-3", password: "7A53" },
  { name: "Revalina Almaiza Fadillah", classRoom: "7A-3", password: "7A54" },
  { name: "Ridho Abiyu Kafi", classRoom: "7A-3", password: "7A55" },
  { name: "Rifki Nuril Huda", classRoom: "7A-3", password: "7A56" },
  { name: "Rifqi Azzam Saputra", classRoom: "7A-3", password: "7A57" },
  { name: "Rizky Nursyawali", classRoom: "7A-3", password: "7A58" },
  { name: "Salsa Aprilia Putri", classRoom: "7A-3", password: "7A59" },
  { name: "Syafa Haliza Putri", classRoom: "7A-3", password: "7A60" },
  { name: "Syafia Nayla Zahra", classRoom: "7A-3", password: "7A61" },
  { name: "Vikryzaky Ariza", classRoom: "7A-3", password: "7A62" },
  { name: "Yake Fain Seto", classRoom: "7A-3", password: "7A63" },
  { name: "Zaky Alfaridzi Ahmad", classRoom: "7A-3", password: "7A64" },

  // KELOMPOK 4 - Ria Fitriana Sari, S.Pd. (Zavira Mesya - Muhammad Alif Ziad)
  { name: "Zavira Mesya Granada", classRoom: "7A-4", password: "7A65" },
  { name: "Zivara Kanaya Letisha", classRoom: "7A-4", password: "7A66" },
  { name: "Ahmad Dameer", classRoom: "7A-4", password: "7A67" },
  { name: "Aina Najwa Ramadhani", classRoom: "7A-4", password: "7A68" },
  { name: "Alifah Nada Islah", classRoom: "7A-4", password: "7A69" },
  { name: "Ananda Syifa Fadillah", classRoom: "7A-4", password: "7A70" },
  { name: "Asyifa Halwa Ali", classRoom: "7A-4", password: "7A71" },
  { name: "Bob Wellson Dumatubun", classRoom: "7A-4", password: "7A72" },
  { name: "Cinta Salsabila", classRoom: "7A-4", password: "7A73" },
  { name: "Demetrio Spartacus Falcao", classRoom: "7A-4", password: "7A74" },
  { name: "Elsa Noviana", classRoom: "7A-4", password: "7A75" },
  { name: "Fathir Zain Musadec", classRoom: "7A-4", password: "7A76" },
  { name: "Ghisella Nur Aprillia", classRoom: "7A-4", password: "7A77" },
  { name: "Hafshoh Uswatun Hasanah", classRoom: "7A-4", password: "7A78" },
  { name: "Haikal Fajar Pratama", classRoom: "7A-4", password: "7A79" },
  { name: "Ibnu Sabil", classRoom: "7A-4", password: "7A80" },
  { name: "Kanaya Putri Syabilla", classRoom: "7A-4", password: "7A81" },
  { name: "Keanno Dean Neymar", classRoom: "7A-4", password: "7A82" },
  { name: "Kenzo Perwira", classRoom: "7A-4", password: "7A83" },
  { name: "Khansa Humaira", classRoom: "7A-4", password: "7A84" },
  { name: "Maulana Malik Ibrahim", classRoom: "7A-4", password: "7A85" },
  { name: "Mayko Koent Moses Baskoro", classRoom: "7A-4", password: "7A86" },
  { name: "Muhammad Alif Ziad", classRoom: "7A-4", password: "7A87" },

  // KELOMPOK 5 - Bahrul Ulum, S.Pd. (Muhammad Arif Rahman - Bambang Hary Bowo)
  { name: "Muhammad Arif Rahman", classRoom: "7A-5", password: "7A88" },
  { name: "Muhammad Azka Alfathan", classRoom: "7A-5", password: "7A89" },
  { name: "Muhammad Dhuke Nazmi", classRoom: "7A-5", password: "7A90" },
  { name: "Muhammad Faidz Airlangga", classRoom: "7A-5", password: "7A91" },
  { name: "Muhammad Fatar Rahman", classRoom: "7A-5", password: "7A92" },
  { name: "Muhammad Haikal Ramadhan", classRoom: "7A-5", password: "7A93" },
  { name: "Naurah Hasna Salsabila", classRoom: "7A-5", password: "7A94" },
  { name: "Rafa Rizki Maulana", classRoom: "7A-5", password: "7A95" },
  { name: "Rafif Panggih Pangestu", classRoom: "7A-5", password: "7A96" },
  { name: "Rayska Nuraisyah Putri", classRoom: "7A-5", password: "7A97" },
  { name: "Rusmin Nuryadin", classRoom: "7A-5", password: "7A98" },
  { name: "Sabil Rizq Arrahman", classRoom: "7A-5", password: "7A99" },
  { name: "Shalsa Billah Kayla Ibrahim", classRoom: "7A-5", password: "7A100" },
  { name: "Zazkia Ramadani Sutrisno", classRoom: "7A-5", password: "7A101" },
  { name: "Zhafran Riziq Argani", classRoom: "7A-5", password: "7A102" },
  { name: "Ahmad Faris", classRoom: "7A-5", password: "7A103" },
  { name: "Alivyan Aisy Putra", classRoom: "7A-5", password: "7A104" },
  { name: "Andreas Darya Christoper", classRoom: "7A-5", password: "7A105" },
  { name: "Ardiansyah Ramadhan", classRoom: "7A-5", password: "7A106" },
  { name: "Asti Nadya Kamilah", classRoom: "7A-5", password: "7A107" },
  { name: "Athira Sabrina", classRoom: "7A-5", password: "7A108" },
  { name: "Azzam Dzulhanan Muzhafar", classRoom: "7A-5", password: "7A109" },
  { name: "Bambang Hary Bowo", classRoom: "7A-5", password: "7A110" },
];
