import { useState, useEffect, useMemo } from 'react';
import { useStudents } from '../context/StudentContext';
import { useApp } from '../context/AppContext';
import './Reports.css';

function exportCSV(students) {
  const headers = ['Name','Email','Roll No','Department','Semester','GPA','Grade','Status','Phone','Address','Attendance','Assignments','Enrolled Date','Courses'];
  const rows = students.map(s => [
    s.name, s.email, s.rollNo, s.department, s.semester,
    s.gpa, s.grade, s.status, s.phone || '', s.address || '',
    s.attendance ?? '', s.assignments ?? '', s.enrolledDate,
    (s.courses || []).join('; ')
  ]);
  const csv = [headers, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `students-export-${new Date().toISOString().split('T')[0]}.csv`;
  a.click(); URL.revokeObjectURL(url);
}

function printReport(students, stats) {
  const html = `<!DOCTYPE html><html><head><title>Student Report</title>
  <style>
    body{font-family:system-ui,sans-serif;color:#111;padding:32px;font-size:13px}
    h1{font-size:24px;margin-bottom:4px}
    .sub{color:#666;margin-bottom:24px;font-size:12px}
    .stats{display:flex;gap:16px;margin-bottom:28px;flex-wrap:wrap}
    .stat{background:#f5f5f5;border-radius:8px;padding:12px 18px;min-width:100px}
    .stat-v{font-size:22px;font-weight:800;margin-bottom:2px}
    .stat-l{font-size:11px;color:#777;text-transform:uppercase;letter-spacing:.05em}
    table{width:100%;border-collapse:collapse;font-size:12px}
    th{background:#f0f0f0;padding:8px 10px;text-align:left;font-size:10px;text-transform:uppercase;letter-spacing:.06em;color:#555;border-bottom:2px solid #ddd}
    td{padding:8px 10px;border-bottom:1px solid #eee;vertical-align:middle}
    tr:hover td{background:#fafafa}
    .grade-A{color:#059669;font-weight:700}
    .grade-B{color:#2563eb;font-weight:700}
    .grade-C{color:#d97706;font-weight:700}
    .grade-D,.grade-F{color:#dc2626;font-weight:700}
    .active{color:#059669}.inactive{color:#999}
    @media print{body{padding:16px}.no-print{display:none}}
  </style></head><body>
  <h1>EduTrack Pro — Student Report</h1>
  <p class="sub">Generated: ${new Date().toLocaleString()} · ${students.length} students</p>
  <div class="stats">
    <div class="stat"><div class="stat-v">${stats.total}</div><div class="stat-l">Total</div></div>
    <div class="stat"><div class="stat-v">${stats.active}</div><div class="stat-l">Active</div></div>
    <div class="stat"><div class="stat-v">${stats.avgGpa}</div><div class="stat-l">Avg GPA</div></div>
    <div class="stat"><div class="stat-v">${stats.avgAttendance}%</div><div class="stat-l">Avg Attend.</div></div>
    <div class="stat"><div class="stat-v">${stats.departments}</div><div class="stat-l">Departments</div></div>
  </div>
  <table><thead><tr>
    <th>Name</th><th>Roll No</th><th>Department</th><th>Sem</th><th>GPA</th><th>Grade</th><th>Attend.</th><th>Status</th>
  </tr></thead><tbody>
    ${students.map(s => `<tr>
      <td><strong>${s.name}</strong><br><span style="color:#999;font-size:11px">${s.email}</span></td>
      <td><code>${s.rollNo}</code></td>
      <td>${s.department}</td>
      <td>${s.semester}</td>
      <td><strong>${s.gpa.toFixed(2)}</strong></td>
      <td class="grade-${s.grade}">${s.grade}</td>
      <td>${s.attendance ?? '—'}%</td>
      <td class="${s.status}">${s.status}</td>
    </tr>`).join('')}
  </tbody></table>
  </body></html>`;
  const w = window.open('', '_blank');
  w.document.write(html); w.document.close();
  setTimeout(() => w.print(), 400);
}

export default function Reports() {
  const { students, stats } = useStudents();
  const { addToast } = useApp();
  const [deptFilter, setDeptFilter] = useState('');
  const [gradeFilter, setGradeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    document.title = 'Reports — EduTrack Pro';
    return () => { document.title = 'EduTrack Pro'; };
  }, []);

  const filtered = useMemo(() => {
    let list = [...students];
    if (search.trim()) { const q = search.toLowerCase(); list = list.filter(s => s.name.toLowerCase().includes(q) || s.rollNo.toLowerCase().includes(q)); }
    if (deptFilter) list = list.filter(s => s.department === deptFilter);
    if (gradeFilter) list = list.filter(s => s.grade === gradeFilter);
    if (statusFilter) list = list.filter(s => s.status === statusFilter);
    return list;
  }, [students, search, deptFilter, gradeFilter, statusFilter]);

  const departments = [...new Set(students.map(s => s.department))].sort();
  const hasFilters = search || deptFilter || gradeFilter || statusFilter;

  const handleCSV = () => { exportCSV(filtered); addToast(`Exported ${filtered.length} records as CSV`, 'success'); };
  const handlePrint = () => { printReport(filtered, stats); addToast('Print preview opened', 'info'); };
  const clearFilters = () => { setSearch(''); setDeptFilter(''); setGradeFilter(''); setStatusFilter(''); };

  // Computed report stats from filtered
  const rStats = useMemo(() => ({
    total: filtered.length,
    active: filtered.filter(s => s.status === 'active').length,
    avgGpa: filtered.length ? +(filtered.reduce((a,s) => a+s.gpa, 0) / filtered.length).toFixed(2) : 0,
    avgAttend: filtered.length ? Math.round(filtered.reduce((a,s) => a+(s.attendance??0), 0) / filtered.length) : 0,
    gradeA: filtered.filter(s => s.grade === 'A').length,
    gradeB: filtered.filter(s => s.grade === 'B').length,
  }), [filtered]);

  return (
    <main className="reports-pg">
      <div className="container">
        {/* Header */}
        <div className="pg-hdr anim-1">
          <div>
            <h1 className="pg-title">Reports</h1>
            <p className="pg-sub">Filter, preview and export student data</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-outline btn-sm" onClick={handlePrint}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6,9 6,2 18,2 18,9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
              Print Report
            </button>
            <button className="btn btn-primary btn-sm" onClick={handleCSV}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7,10 12,15 17,10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Export CSV
            </button>
          </div>
        </div>

        {/* Summary tiles */}
        <div className="report-tiles anim-2">
          {[
            { label: 'Selected Records', val: rStats.total, color: 'var(--blue)' },
            { label: 'Active', val: rStats.active, color: 'var(--teal)' },
            { label: 'Avg GPA', val: rStats.avgGpa, color: 'var(--amber)' },
            { label: 'Avg Attendance', val: `${rStats.avgAttend}%`, color: 'var(--violet)' },
            { label: 'Grade A Students', val: rStats.gradeA, color: 'var(--teal)' },
            { label: 'Grade B Students', val: rStats.gradeB, color: 'var(--blue)' },
          ].map(({ label, val, color }) => (
            <div key={label} className="report-tile">
              <div className="rt-val" style={{ color }}>{val}</div>
              <div className="rt-label">{label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="report-filters anim-3">
          <div className="rf-title">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
            Filter Report
          </div>
          <div className="rf-controls">
            <input className="rf-input" placeholder="Search name or roll no…" value={search} onChange={e => setSearch(e.target.value)} />
            <select className="rf-select" value={deptFilter} onChange={e => setDeptFilter(e.target.value)}>
              <option value="">All Departments</option>
              {departments.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <select className="rf-select" value={gradeFilter} onChange={e => setGradeFilter(e.target.value)}>
              <option value="">All Grades</option>
              {['A','B','C','D','F'].map(g => <option key={g} value={g}>Grade {g}</option>)}
            </select>
            <select className="rf-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            {hasFilters && <button className="btn btn-ghost btn-sm" onClick={clearFilters}>Clear</button>}
          </div>
          <div className="rf-count">
            Showing <strong>{filtered.length}</strong> of <strong>{students.length}</strong> students
          </div>
        </div>

        {/* Table Preview */}
        <div className="report-table-wrap anim-4">
          <div className="rt-header">
            <span className="rt-header-title">Report Preview</span>
            <div className="rt-header-actions">
              <button className="btn btn-outline btn-sm" onClick={handlePrint}>Print</button>
              <button className="btn btn-primary btn-sm" onClick={handleCSV}>Download CSV</button>
            </div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="rt-table">
              <thead>
                <tr>
                  {['#','Name','Roll No','Department','Semester','GPA','Grade','Attendance','Assignments','Status','Enrolled'].map(h => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={11} style={{ textAlign: 'center', padding: '48px', color: 'var(--fg-4)' }}>No students match the current filters</td></tr>
                ) : filtered.map((s, i) => {
                  const gpaColor = s.gpa >= 3.5 ? 'var(--teal)' : s.gpa >= 3.0 ? 'var(--blue)' : s.gpa >= 2.0 ? 'var(--amber)' : 'var(--rose)';
                  return (
                    <tr key={s.id} className="rt-row">
                      <td style={{ color: 'var(--fg-4)', fontSize: 12 }}>{i + 1}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 28, height: 28, borderRadius: 7, background: s.color+'22', border: `1.5px solid ${s.color}44`, color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 800, flexShrink: 0 }}>{s.avatar}</div>
                          <div>
                            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg)' }}>{s.name}</div>
                            <div style={{ fontSize: 11, color: 'var(--fg-4)' }}>{s.email}</div>
                          </div>
                        </div>
                      </td>
                      <td><code style={{ fontSize: 11.5, color: 'var(--fg-3)' }}>{s.rollNo}</code></td>
                      <td style={{ fontSize: 12.5 }}>{s.department}</td>
                      <td style={{ fontSize: 12.5, textAlign: 'center' }}>{s.semester}</td>
                      <td style={{ fontWeight: 800, color: gpaColor, fontSize: 14 }}>{s.gpa.toFixed(2)}</td>
                      <td><span className={`badge badge-${s.grade}`}>{s.grade}</span></td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <div style={{ flex: 1, height: 4, background: 'var(--ink-3)', borderRadius: 2, overflow: 'hidden', minWidth: 40 }}>
                            <div style={{ height: '100%', width: `${s.attendance??0}%`, background: (s.attendance??0)>=90?'var(--teal)':(s.attendance??0)>=75?'var(--amber)':'var(--rose)', borderRadius: 2 }} />
                          </div>
                          <span style={{ fontSize: 12, color: 'var(--fg-3)' }}>{s.attendance??'—'}%</span>
                        </div>
                      </td>
                      <td style={{ fontSize: 12.5, color: 'var(--fg-3)', textAlign: 'center' }}>{s.assignments??'—'}%</td>
                      <td><span className={`badge badge-${s.status}`}>{s.status}</span></td>
                      <td style={{ fontSize: 11.5, color: 'var(--fg-4)' }}>{s.enrolledDate}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
