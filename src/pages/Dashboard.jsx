import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStudents } from '../context/StudentContext';
import './Dashboard.css';

function MiniBar({ label, value, max, color, suffix = '' }) {
  const pct = max ? Math.round((value / max) * 100) : 0;
  return (
    <div className="mini-bar">
      <div className="mini-bar-top">
        <span className="mini-bar-label">{label}</span>
        <span className="mini-bar-val" style={{ color }}>{value}{suffix}</span>
      </div>
      <div className="mini-bar-track">
        <div className="mini-bar-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

function StatTile({ label, value, sub, color, icon }) {
  const spark = [42, 55, 49, 64, 58, 72, 68];
  const [display, setDisplay] = useState(0);
  const num = Number.parseFloat(String(value).replace('%', ''));

  useEffect(() => {
    if (Number.isNaN(num)) return;
    const duration = 650;
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      setDisplay(Math.round(num * progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [num]);

  const valueText = Number.isNaN(num) ? value : `${display}${String(value).includes('%') ? '%' : ''}`;
  return (
    <motion.div className="stat-tile" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.26 }}>
      <div className="stat-tile-icon" style={{ color, background: color + '18' }}>{icon}</div>
      <div className="stat-tile-right">
        <div className="stat-tile-val" style={{ color }}>{valueText}</div>
        <div className="stat-tile-label">{label}</div>
        {sub && <div className="stat-tile-sub">{sub}</div>}
        <div className="stat-spark">
          {spark.map((h, i) => <span key={i} style={{ height: `${h}%`, background: color }} />)}
        </div>
      </div>
    </motion.div>
  );
}

export default function Dashboard() {
  const { students, stats } = useStudents();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Dashboard — EduTrack Pro';
    return () => { document.title = 'EduTrack Pro'; };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 550);
    return () => clearTimeout(t);
  }, []);

  const topStudents = stats.topStudents;
  const recent = [...students].sort((a,b) => b.id - a.id).slice(0, 6);
  const pendingFees = Math.round(students.length * 0.36);
  const activeTeachers = Math.max(12, Math.round(students.length / 2.5));
  const courseEnrollment = students.length ? Math.round(students.reduce((a, s) => a + (s.courses?.length || 0), 0) / students.length) : 0;
  const examPerformance = students.length ? Math.round(students.reduce((a, s) => a + (s.assignments ?? 0), 0) / students.length) : 0;
  const today = new Date();
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const month = today.toLocaleString('default', { month: 'long' });
  const quickActions = ['Create student profile', 'Publish attendance summary', 'Share weekly report', 'Schedule advisor meeting'];
  const activity = [
    { text: 'Attendance synced for 6th semester', time: '2h ago', tone: 'var(--success)' },
    { text: 'New student record approved', time: '4h ago', tone: 'var(--blue)' },
    { text: 'Warning: 3 low attendance alerts', time: '5h ago', tone: 'var(--warning)' },
    { text: 'Semester grade sheet exported', time: 'Yesterday', tone: 'var(--violet)' },
  ];
  const advancedModules = [
    ['AI Chatbot Assistant', '/admin-modules'],
    ['QR Attendance Scanner', '/admin-modules'],
    ['Fee Payment Integration', '/admin-modules'],
    ['Scholarship Portal', '/admin-modules'],
    ['Hostel Management', '/admin-modules'],
    ['Transport Tracking', '/admin-modules'],
    ['Assignment Submission', '/teacher-portal'],
    ['Parent Portal', '/parent-portal'],
    ['Teacher Portal', '/teacher-portal'],
  ];

  const gradeColors = { A: 'var(--teal)', B: 'var(--blue)', C: 'var(--amber)', D: 'var(--rose)', F: 'var(--rose)' };

  return (
    <main className="dash">
      <div className="container">

        {/* Page header */}
        <div className="dash-hdr anim-1">
          <div>
            <h1 className="dash-title">Dashboard</h1>
            <p className="dash-sub">Academic overview for {students.length} enrolled students</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Link to="/reports" className="btn btn-outline btn-sm">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10,9 9,9 8,9"/></svg>
              Reports
            </Link>
            <Link to="/students/new" className="btn btn-primary btn-sm">+ Add Student</Link>
          </div>
        </div>

        {/* Stat tiles */}
        <div className="stat-tiles anim-2">
          {loading && Array.from({ length: 6 }, (_, i) => <div key={`sk-${i}`} className="dashboard-skeleton" />)}
          {!loading && (
            <>
          <StatTile label="Total Students" value={stats.total} sub="All records" color="var(--blue)"
            icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>} />
          <StatTile label="Attendance %" value={`${stats.avgAttendance}%`} sub="Campus average" color="var(--teal)"
            icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>} />
          <StatTile label="Pending Fees" value={pendingFees} sub="Requires follow-up" color="var(--amber)"
            icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>} />
          <StatTile label="Active Teachers" value={activeTeachers} sub="Teaching this term" color="var(--sky)"
            icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>} />
          <StatTile label="Course Enrollment" value={courseEnrollment} sub="Avg courses/student" color="var(--blue)"
            icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>} />
          <StatTile label="Exam Performance" value={`${examPerformance}%`} sub="Assignment trend" color="var(--violet)"
            icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>} />
            </>
          )}
        </div>

        {/* Charts row */}
        <div className="dash-charts anim-3">
          {/* Grade Distribution */}
          <div className="dash-panel">
            <div className="panel-hdr">
              <h3 className="panel-title">Grade Distribution</h3>
              <span className="label-xs">{stats.total} students</span>
            </div>
            <div className="grade-bars">
              {stats.gradeDistribution.map(({ grade, count }) => (
                <MiniBar key={grade} label={`Grade ${grade}`} value={count} max={stats.total}
                  color={gradeColors[grade]} suffix={` (${stats.total ? Math.round((count/stats.total)*100) : 0}%)`} />
              ))}
            </div>
          </div>

          {/* Department */}
          <div className="dash-panel">
            <div className="panel-hdr">
              <h3 className="panel-title">By Department</h3>
              <span className="label-xs">{stats.departments} depts</span>
            </div>
            <div className="dept-bars">
              {stats.deptDistribution.map(({ dept, count }, i) => {
                const colors = ['var(--blue)','var(--violet)','var(--teal)','var(--amber)','var(--rose)'];
                return (
                  <MiniBar key={dept} label={dept} value={count} max={stats.total}
                    color={colors[i % colors.length]} />
                );
              })}
            </div>
          </div>

          {/* Semester spread */}
          <div className="dash-panel">
            <div className="panel-hdr">
              <h3 className="panel-title">Semester Spread</h3>
              <span className="label-xs">Distribution</span>
            </div>
            <div className="sem-vis">
              {stats.semesterDistribution.map(({ sem, count }, i) => {
                const h = stats.total ? Math.max(8, (count / stats.total) * 120) : 8;
                const colors = ['var(--blue)','var(--violet)','var(--teal)','var(--amber)','var(--rose)','var(--blue)','var(--violet)','var(--teal)'];
                return (
                  <div key={sem} className="sem-bar-wrap" title={`${sem} Sem: ${count} students`}>
                    <div className="sem-bar-val">{count}</div>
                    <div className="sem-bar" style={{ height: h, background: colors[i % colors.length] }} />
                    <div className="sem-bar-label">{sem.replace('th','').replace('rd','').replace('nd','').replace('st','')}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tables */}
        <div className="dash-tables anim-4">
          {/* Top Performers */}
          <div className="dash-panel">
            <div className="panel-hdr">
              <h3 className="panel-title">Top Performers</h3>
              <Link to="/students" className="panel-link">View all</Link>
            </div>
            <div className="perf-list">
              {topStudents.map((s, i) => {
                const gpaColor = s.gpa >= 3.5 ? 'var(--teal)' : s.gpa >= 3.0 ? 'var(--blue)' : 'var(--amber)';
                return (
                  <Link to={`/students/${s.id}`} key={s.id} className="perf-row">
                    <div className="perf-rank" style={{ color: i === 0 ? 'var(--amber)' : 'var(--fg-4)' }}>
                      {`#${i+1}`}
                    </div>
                    <div className="s-avatar" style={{ width: 32, height: 32, background: s.color+'22', border: `2px solid ${s.color}44`, color: s.color, fontSize: 10, fontWeight: 800, borderRadius: 8 }}>{s.avatar}</div>
                    <div className="perf-info">
                      <div className="perf-name">{s.name}</div>
                      <div className="perf-dept">{s.department}</div>
                    </div>
                    <div className="perf-right">
                      <span style={{ fontWeight: 800, fontSize: 15, color: gpaColor }}>{s.gpa.toFixed(2)}</span>
                      <span className={`badge badge-${s.grade}`}>{s.grade}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Recent */}
          <div className="dash-panel">
            <div className="panel-hdr">
              <h3 className="panel-title">Recently Added</h3>
              <Link to="/students" className="panel-link">View all</Link>
            </div>
            <div className="perf-list">
              {recent.map(s => (
                <Link to={`/students/${s.id}`} key={s.id} className="perf-row">
                  <div className="s-avatar" style={{ width: 32, height: 32, background: s.color+'22', border: `2px solid ${s.color}44`, color: s.color, fontSize: 10, fontWeight: 800, borderRadius: 8 }}>{s.avatar}</div>
                  <div className="perf-info">
                    <div className="perf-name">{s.name}</div>
                    <div className="perf-dept">{s.rollNo} · {s.semester} Sem</div>
                  </div>
                  <span className={`badge badge-${s.status}`}>{s.status}</span>
                </Link>
              ))}
              {recent.length === 0 && <div className="empty" style={{ padding: '24px 0' }}><div className="empty-sub">No students yet</div></div>}
            </div>
          </div>
        </div>

        {/* GPA Overview removed per request */}

        <div className="dash-widgets anim-5">
          <div className="dash-panel">
            <div className="panel-hdr">
              <h3 className="panel-title">Activity Feed</h3>
              <span className="label-xs">Live updates</span>
            </div>
            <div className="activity-feed">
              {activity.map((item) => (
                <div key={item.text} className="activity-item">
                  <span className="activity-dot" style={{ background: item.tone }} />
                  <div className="activity-text">
                    <p>{item.text}</p>
                    <small>{item.time}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Advanced Campus Modules removed */}

      </div>
    </main>
  );
}
