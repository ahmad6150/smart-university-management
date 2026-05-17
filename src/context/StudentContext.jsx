import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const StudentContext = createContext(null);

const SAMPLE = [
  { id: 1,  name: 'Aisha Khan',       email: 'aisha.khan@university.edu',    rollNo: 'CS-2021-001', department: 'Computer Science',        semester: '6th', gpa: 3.85, grade: 'A', status: 'active',   phone: '0300-1234567', address: 'Lahore, Punjab',      enrolledDate: '2021-09-01', courses: ['Data Structures','Algorithms','Web Development'],   attendance: 94, assignments: 96, avatar: 'AK', color: '#4f8ef7' },
  { id: 2,  name: 'Bilal Ahmed',       email: 'bilal.ahmed@university.edu',   rollNo: 'CS-2021-002', department: 'Computer Science',        semester: '6th', gpa: 3.20, grade: 'B', status: 'active',   phone: '0311-2345678', address: 'Karachi, Sindh',      enrolledDate: '2021-09-01', courses: ['Database Systems','OOP','Networks'],                 attendance: 88, assignments: 85, avatar: 'BA', color: '#9b72f7' },
  { id: 3,  name: 'Fatima Malik',      email: 'fatima.malik@university.edu',  rollNo: 'EE-2020-015', department: 'Electrical Engineering', semester: '8th', gpa: 3.92, grade: 'A', status: 'active',   phone: '0333-3456789', address: 'Islamabad',           enrolledDate: '2020-09-01', courses: ['Circuit Theory','Signals','Control Systems'],       attendance: 97, assignments: 98, avatar: 'FM', color: '#34d9b3' },
  { id: 4,  name: 'Omar Siddiqui',     email: 'omar.siddiqui@university.edu', rollNo: 'BBA-2022-008',department: 'Business Administration',semester: '4th', gpa: 2.70, grade: 'C', status: 'active',   phone: '0321-4567890', address: 'Multan, Punjab',      enrolledDate: '2022-09-01', courses: ['Marketing','Finance','Management'],                  attendance: 79, assignments: 72, avatar: 'OS', color: '#f5a623' },
  { id: 5,  name: 'Zara Hussain',      email: 'zara.hussain@university.edu',  rollNo: 'ME-2021-022', department: 'Mechanical Engineering', semester: '6th', gpa: 3.55, grade: 'A', status: 'inactive', phone: '0345-5678901', address: 'Faisalabad, Punjab',  enrolledDate: '2021-09-01', courses: ['Thermodynamics','Fluid Mechanics','CAD'],           attendance: 91, assignments: 90, avatar: 'ZH', color: '#f75f7a' },
  { id: 6,  name: 'Hassan Raza',       email: 'hassan.raza@university.edu',   rollNo: 'CS-2022-019', department: 'Computer Science',        semester: '4th', gpa: 2.40, grade: 'C', status: 'active',   phone: '0312-6789012', address: 'Rawalpindi, Punjab', enrolledDate: '2022-09-01', courses: ['Prog Fundamentals','Calculus','Physics'],           attendance: 75, assignments: 68, avatar: 'HR', color: '#4f8ef7' },
  { id: 7,  name: 'Sana Tariq',        email: 'sana.tariq@university.edu',    rollNo: 'MATH-2021-005',department: 'Mathematics',           semester: '6th', gpa: 3.70, grade: 'A', status: 'active',   phone: '0300-7890123', address: 'Lahore, Punjab',      enrolledDate: '2021-09-01', courses: ['Real Analysis','Linear Algebra','Statistics'],      attendance: 95, assignments: 93, avatar: 'ST', color: '#9b72f7' },
  { id: 8,  name: 'Usman Ali',         email: 'usman.ali@university.edu',     rollNo: 'CE-2023-003', department: 'Civil Engineering',      semester: '2nd', gpa: 3.10, grade: 'B', status: 'active',   phone: '0344-8901234', address: 'Peshawar, KPK',       enrolledDate: '2023-09-01', courses: ['Engineering Drawing','Surveying','Maths'],          attendance: 86, assignments: 82, avatar: 'UA', color: '#34d9b3' },
];

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(() => {
    try { const s = localStorage.getItem('sms-v2-students'); return s ? JSON.parse(s) : SAMPLE; }
    catch { return SAMPLE; }
  });

  useEffect(() => {
    localStorage.setItem('sms-v2-students', JSON.stringify(students));
  }, [students]);

  const COLORS = ['#4f8ef7','#9b72f7','#34d9b3','#f5a623','#f75f7a','#64c5f7','#7af7c2'];
  const initials = name => name.split(' ').map(p => p[0]).join('').slice(0,2).toUpperCase();

  const addStudent = useCallback((data) => {
    const s = {
      ...data,
      id: Date.now(),
      enrolledDate: new Date().toISOString().split('T')[0],
      avatar: initials(data.name),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      attendance: data.attendance || Math.floor(Math.random()*20)+78,
      assignments: data.assignments || Math.floor(Math.random()*20)+75,
    };
    setStudents(p => [s, ...p]);
    return s;
  }, []);

  const updateStudent = useCallback((id, data) => {
    setStudents(p => p.map(s => s.id === id ? { ...s, ...data, avatar: initials(data.name || s.name) } : s));
  }, []);

  const deleteStudent = useCallback((id) => setStudents(p => p.filter(s => s.id !== id)), []);
  const getStudent = useCallback((id) => students.find(s => s.id === Number(id)), [students]);

  const stats = {
    total: students.length,
    active: students.filter(s => s.status === 'active').length,
    inactive: students.filter(s => s.status === 'inactive').length,
    avgGpa: students.length ? +(students.reduce((a,s) => a+s.gpa,0)/students.length).toFixed(2) : 0,
    avgAttendance: students.length ? Math.round(students.reduce((a,s) => a+(s.attendance||0),0)/students.length) : 0,
    departments: [...new Set(students.map(s => s.department))].length,
    gradeDistribution: ['A','B','C','D','F'].map(g => ({ grade: g, count: students.filter(s=>s.grade===g).length })),
    deptDistribution: [...new Set(students.map(s => s.department))].map(d => ({ dept: d, count: students.filter(s=>s.department===d).length })).sort((a,b)=>b.count-a.count),
    semesterDistribution: ['1st','2nd','3rd','4th','5th','6th','7th','8th'].map(sem => ({ sem, count: students.filter(s=>s.semester===sem).length })).filter(x=>x.count>0),
    topStudents: [...students].sort((a,b)=>b.gpa-a.gpa).slice(0,5),
  };

  return (
    <StudentContext.Provider value={{ students, addStudent, updateStudent, deleteStudent, getStudent, stats }}>
      {children}
    </StudentContext.Provider>
  );
}

export const useStudents = () => useContext(StudentContext);
