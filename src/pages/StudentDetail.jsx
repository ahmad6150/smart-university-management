import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';
import { useApp } from '../context/AppContext';
import StudentForm from '../components/StudentForm';
import './StudentDetail.css';

export default function StudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getStudent, updateStudent, deleteStudent } = useStudents();
  const { addToast } = useApp();
  const [editing, setEditing] = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const student = getStudent(id);

  useEffect(() => {
    if (student) document.title = `${student.name} — EduTrack Pro`;
    return () => { document.title = 'EduTrack Pro'; };
  }, [student]);

  if (!student) {
    return (
      <main style={{ padding: '80px 0', flex: 1 }}>
        <div className="container">
          <div className="empty">
            <div className="empty-icon">🔍</div>
            <div className="empty-title">Student not found</div>
            <div className="empty-sub">This record may have been deleted or the ID is invalid.</div>
            <Link to="/students" className="btn btn-primary" style={{ marginTop: 14 }}>← Back to Students</Link>
          </div>
        </div>
      </main>
    );
  }

  const handleUpdate = (data) => {
    updateStudent(student.id, data);
    addToast(`${data.name} updated`, 'success');
    setEditing(false);
  };

  const handleDelete = () => {
    deleteStudent(student.id);
    addToast(`${student.name} removed`, 'error');
    navigate('/students');
  };

  const gpaColor = student.gpa >= 3.5 ? 'var(--teal)' : student.gpa >= 3.0 ? 'var(--blue)' : student.gpa >= 2.0 ? 'var(--amber)' : 'var(--rose)';
  const gpaWidth = (student.gpa / 4) * 100;
  const attendColor = (student.attendance ?? 0) >= 90 ? 'var(--teal)' : (student.attendance ?? 0) >= 75 ? 'var(--amber)' : 'var(--rose)';
  const feesDue = 120000 - Math.round((student.gpa * 9000) + ((student.attendance ?? 0) * 200));
  const feesPaid = Math.max(0, 120000 - feesDue);
  const docs = [
    { name: 'Admission Form', status: 'verified' },
    { name: 'Fee Voucher', status: feesDue > 0 ? 'pending' : 'verified' },
    { name: 'Transcript', status: 'verified' },
    { name: 'ID Verification', status: 'pending' },
  ];

  const tabs = ['overview', 'records', 'attendance', 'fees', 'documents', 'performance'];

  return (
    <main className="detail-pg">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb anim-1">
          <Link to="/students" className="bc-back">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            Students
          </Link>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--fg-4)' }}><path d="M9 18l6-6-6-6"/></svg>
          <span style={{ fontSize: 13, color: 'var(--fg-3)' }}>{student.name}</span>
        </div>

        {editing ? (
          <div className="anim-1">
            <div className="edit-hdr">
              <h2 className="edit-title">Editing — {student.name}</h2>
              <button className="btn btn-ghost btn-sm" onClick={() => setEditing(false)}>Cancel</button>
            </div>
            <div className="edit-form-wrap">
              <StudentForm initial={student} onSubmit={handleUpdate} onCancel={() => setEditing(false)} />
            </div>
          </div>
        ) : (
          <div className="detail-layout">
            {/* Sidebar */}
            <aside className="detail-sidebar anim-1">
              {/* Profile card */}
              <div className="profile-card">
                <div className="profile-avatar-wrap">
                  <div className="profile-avatar" style={{ background: student.color + '22', border: `3px solid ${student.color}55`, color: student.color }}>
                    {student.avatar}
                  </div>
                  <div className={`profile-status-dot ${student.status}`} title={student.status} />
                </div>

                <h1 className="profile-name">{student.name}</h1>
                <div className="profile-roll">{student.rollNo}</div>
                <div className="profile-dept">{student.department}</div>

                <div className="profile-badges">
                  <span className={`badge badge-${student.grade}`}>Grade {student.grade}</span>
                  <span className={`badge badge-${student.status}`}>{student.status}</span>
                </div>

                {/* Quick metrics */}
                <div className="profile-metrics">
                  <div className="pm-item">
                    <div className="pm-val" style={{ color: gpaColor }}>{student.gpa.toFixed(2)}</div>
                    <div className="pm-key">GPA</div>
                  </div>
                  <div className="pm-div" />
                  <div className="pm-item">
                    <div className="pm-val">{student.semester}</div>
                    <div className="pm-key">Semester</div>
                  </div>
                  <div className="pm-div" />
                  <div className="pm-item">
                    <div className="pm-val" style={{ color: attendColor }}>{student.attendance ?? '—'}%</div>
                    <div className="pm-key">Attend.</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="profile-actions">
                  <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setEditing(true)}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    Edit
                  </button>
                  <button className="btn btn-danger btn-icon" onClick={() => setConfirmDel(true)} title="Delete student">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3,6 5,6 21,6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                  </button>
                </div>
              </div>

              {/* GPA Bar */}
              <div className="sidebar-card">
                <div className="sc-label">GPA Progress</div>
                <div className="gpa-bar-wrap">
                  <div className="gpa-bar-track">
                    <div className="gpa-bar-fill" style={{ width: `${gpaWidth}%`, background: gpaColor }} />
                  </div>
                  <div className="gpa-bar-markers">
                    {[0, 1, 2, 3, 4].map(n => (
                      <span key={n}>{n}</span>
                    ))}
                  </div>
                </div>
                <div className="gpa-bar-val" style={{ color: gpaColor }}>{student.gpa.toFixed(2)} / 4.00</div>
              </div>

              {/* Attendance */}
              <div className="sidebar-card">
                <div className="sc-label">Attendance</div>
                <div className="attend-ring-wrap">
                  <svg width="80" height="80" viewBox="0 0 80 80">
                    <circle cx="40" cy="40" r="34" fill="none" stroke="var(--ink-3)" strokeWidth="8" />
                    <circle cx="40" cy="40" r="34" fill="none" stroke={attendColor} strokeWidth="8"
                      strokeDasharray={`${2 * Math.PI * 34}`}
                      strokeDashoffset={`${2 * Math.PI * 34 * (1 - (student.attendance ?? 0) / 100)}`}
                      strokeLinecap="round"
                      transform="rotate(-90 40 40)"
                      style={{ transition: 'stroke-dashoffset 0.8s ease' }}
                    />
                    <text x="40" y="40" textAnchor="middle" dominantBaseline="central"
                      fill={attendColor} fontSize="14" fontWeight="800" fontFamily="var(--font)">
                      {student.attendance ?? 0}%
                    </text>
                  </svg>
                  <div className="attend-label">Attendance rate</div>
                </div>
              </div>
            </aside>

            {/* Main content */}
            <div className="detail-main anim-2">
              {/* Tabs */}
              <div className="detail-tabs">
                {tabs.map(t => (
                  <button key={t} className={`detail-tab ${activeTab === t ? 'active' : ''}`}
                    onClick={() => setActiveTab(t)}>
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>

              {/* Overview tab */}
              {activeTab === 'overview' && (
                <div className="tab-content">
                  <div className="info-section">
                    <div className="info-section-title">Contact Information</div>
                    <div className="info-grid">
                      {[
                        ['Email', student.email],
                        ['Phone', student.phone || '—'],
                        ['Address', student.address || '—'],
                        ['Enrolled', student.enrolledDate],
                      ].map(([k, v]) => (
                        <div key={k} className="info-item">
                          <div className="info-key">{k}</div>
                          <div className="info-val">{v}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="info-section">
                    <div className="info-section-title">Performance Summary</div>
                    <div className="perf-summary">
                      {[
                        { label: 'GPA', value: student.gpa.toFixed(2), max: 4, color: gpaColor },
                        { label: 'Attendance', value: `${student.attendance ?? 0}%`, max: 100, color: attendColor, raw: student.attendance ?? 0 },
                        { label: 'Assignments', value: `${student.assignments ?? 0}%`, max: 100, color: 'var(--violet)', raw: student.assignments ?? 0 },
                      ].map(({ label, value, max, color, raw }) => (
                        <div key={label} className="perf-sum-row">
                          <div className="perf-sum-label">{label}</div>
                          <div className="perf-sum-bar">
                            <div className="perf-sum-fill" style={{
                              width: `${raw !== undefined ? (raw / max) * 100 : (parseFloat(value) / max) * 100}%`,
                              background: color
                            }} />
                          </div>
                          <div className="perf-sum-val" style={{ color }}>{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Records tab */}
              {activeTab === 'records' && (
                <div className="tab-content">
                  <div className="info-section">
                    <div className="info-section-title">Academic Details</div>
                    <div className="info-grid">
                      {[
                        ['Department', student.department],
                        ['Semester', `${student.semester} Semester`],
                        ['GPA', `${student.gpa.toFixed(2)} / 4.00`],
                        ['Grade', student.grade],
                        ['Status', student.status],
                        ['Roll Number', student.rollNo],
                      ].map(([k, v]) => (
                        <div key={k} className="info-item">
                          <div className="info-key">{k}</div>
                          <div className="info-val">
                            {k === 'Grade' ? <span className={`badge badge-${v}`}>{v}</span> :
                             k === 'Status' ? <span className={`badge badge-${v}`}>{v}</span> : v}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="info-section">
                    <div className="info-section-title">Grade History</div>
                    <div className="grade-history">
                      {['A','B','C','D','F'].map(g => (
                        <div key={g} className={`grade-hist-item ${student.grade === g ? 'current' : ''}`}>
                          <span className={`badge badge-${g}`}>{g}</span>
                          <div className="grade-hist-bar-wrap">
                            <div className="grade-hist-bar" style={{
                              width: student.grade === g ? '100%' : '0%',
                              background: `var(--grade-${g})`
                            }} />
                          </div>
                          {student.grade === g && <span className="grade-hist-cur">Current</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Attendance tab */}
              {activeTab === 'attendance' && (
                <div className="tab-content">
                  <div className="info-section">
                    <div className="info-section-title">Attendance Records</div>
                    <div className="perf-summary">
                      {[92, 88, 94, 86, student.attendance ?? 0].map((v, i) => (
                        <div key={i} className="perf-sum-row">
                          <div className="perf-sum-label">Week {i + 1}</div>
                          <div className="perf-sum-bar">
                            <div className="perf-sum-fill" style={{ width: `${v}%`, background: v >= 90 ? 'var(--success)' : v >= 75 ? 'var(--warning)' : 'var(--error)' }} />
                          </div>
                          <div className="perf-sum-val">{v}%</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Fees tab */}
              {activeTab === 'fees' && (
                <div className="tab-content">
                  <div className="info-section">
                    <div className="info-section-title">Fee Ledger</div>
                    <div className="fees-grid">
                      <div className="fee-card">
                        <span>Total Payable</span>
                        <strong>PKR 120,000</strong>
                      </div>
                      <div className="fee-card">
                        <span>Paid</span>
                        <strong style={{ color: 'var(--success)' }}>PKR {feesPaid.toLocaleString()}</strong>
                      </div>
                      <div className="fee-card">
                        <span>Pending</span>
                        <strong style={{ color: feesDue > 0 ? 'var(--warning)' : 'var(--success)' }}>PKR {Math.max(0, feesDue).toLocaleString()}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Documents tab */}
              {activeTab === 'documents' && (
                <div className="tab-content">
                  <div className="info-section">
                    <div className="info-section-title">Documents</div>
                    <div className="docs-list">
                      {docs.map(doc => (
                        <div key={doc.name} className="doc-row">
                          <span>{doc.name}</span>
                          <span className={`badge ${doc.status === 'verified' ? 'badge-A' : 'badge-C'}`}>{doc.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Performance tab */}
              {activeTab === 'performance' && (
                <div className="tab-content">
                  <div className="info-section">
                    <div className="info-section-title">Performance Charts</div>
                    {(student.courses || []).length > 0 ? (
                      <div className="courses-grid">
                        {(student.courses || []).map((c, i) => (
                          <div key={i} className="course-card">
                            <div className="course-icon" style={{ background: ['var(--blue-dim)','var(--teal-dim)','var(--violet-dim)','var(--amber-dim)'][i % 4] }}>{c.charAt(0)}</div>
                            <div style={{ width: '100%' }}>
                              <span className="course-name">{c}</span>
                              <div className="perf-sum-bar" style={{ marginTop: 8 }}>
                                <div className="perf-sum-fill" style={{ width: `${65 + ((i + 1) * 6)}%`, background: i % 2 ? 'var(--blue)' : 'var(--teal)' }} />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="empty" style={{ padding: '32px 0' }}>
                        <div className="empty-icon">📚</div>
                        <div className="empty-sub">No course performance data</div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirm */}
      {confirmDel && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setConfirmDel(false)}>
          <div className="modal" style={{ maxWidth: 400 }}>
            <div className="modal-hdr">
              <h2 className="modal-title">Delete Student</h2>
              <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setConfirmDel(false)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>
            <p style={{ fontSize: 14, color: 'var(--fg-2)', marginBottom: 6 }}>
              Remove <strong>{student.name}</strong> from the system? This cannot be undone.
            </p>
            <p style={{ fontSize: 12, color: 'var(--fg-4)', marginBottom: 24 }}>Roll No: {student.rollNo}</p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button className="btn btn-outline" onClick={() => setConfirmDel(false)}>Cancel</button>
              <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
