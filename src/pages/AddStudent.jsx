import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';
import { useApp } from '../context/AppContext';
import StudentForm from '../components/StudentForm';
import './AddStudent.css';

export default function AddStudent() {
  const { addStudent } = useStudents();
  const { addToast } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Add Student — EduTrack Pro';
    return () => { document.title = 'EduTrack Pro'; };
  }, []);

  const handleSubmit = (data) => {
    const s = addStudent(data);
    addToast(`${data.name} added successfully!`, 'success');
    navigate(`/students/${s.id}`);
  };

  return (
    <main className="add-pg">
      <div className="container">
        <div className="breadcrumb anim-1">
          <Link to="/students" className="bc-back">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            Back to Students
          </Link>
        </div>

        <div className="add-layout">
          <div className="add-sidebar anim-2">
            <h1 className="add-title">New Student</h1>
            <p className="add-desc">
              Complete the 3-step form to register a new student. Required fields are marked with *.
            </p>

            <div className="add-info-card">
              <div className="aic-title">Roll Number Format</div>
              <div className="aic-body">
                <code>DEPT-YEAR-NUM</code>
                <div className="aic-examples">
                  <span>CS-2021-001</span>
                  <span>EE-2022-015</span>
                  <span>BBA-2023-008</span>
                </div>
              </div>
            </div>

            <div className="add-info-card">
              <div className="aic-title">GPA Scale</div>
              <div className="aic-scale">
                {[['A','3.5–4.0','var(--teal)'],['B','3.0–3.4','var(--blue)'],['C','2.0–2.9','var(--amber)'],['D','1.0–1.9','var(--rose)']].map(([g,r,c]) => (
                  <div key={g} className="aic-scale-row">
                    <span className={`badge badge-${g}`}>{g}</span>
                    <span style={{ fontSize: 12, color: 'var(--fg-3)' }}>{r}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="add-info-card aic-tip">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              All data is saved locally in your browser automatically.
            </div>
          </div>

          <div className="add-form-wrap anim-3">
            <StudentForm onSubmit={handleSubmit} onCancel={() => navigate('/students')} />
          </div>
        </div>
      </div>
    </main>
  );
}
