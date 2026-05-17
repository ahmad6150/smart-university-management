import { useState, useEffect } from 'react';
import './StudentForm.css';

const DEPTS = ['Computer Science','Electrical Engineering','Mechanical Engineering','Business Administration','Civil Engineering','Mathematics','Physics'];
const SEMESTERS = ['1st','2nd','3rd','4th','5th','6th','7th','8th'];
const GRADES = ['A','B','C','D','F'];

const EMPTY = { name:'', email:'', rollNo:'', department:'', semester:'', gpa:'', grade:'', status:'active', phone:'', address:'', courses:'' };

export default function StudentForm({ initial = null, onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (initial) setForm({ ...initial, courses: Array.isArray(initial.courses) ? initial.courses.join(', ') : (initial.courses || '') });
  }, [initial]);

  const rules = {
    name:       v => !v.trim() ? 'Full name is required' : v.trim().length < 3 ? 'Min 3 characters' : '',
    email:      v => !v.trim() ? 'Email is required' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Invalid email format' : '',
    rollNo:     v => !v.trim() ? 'Roll number is required' : !/^[A-Z]{2,6}-\d{4}-\d{3,4}$/.test(v) ? 'Format: DEPT-YEAR-NUM e.g. CS-2021-001' : '',
    department: v => !v ? 'Select a department' : '',
    semester:   v => !v ? 'Select a semester' : '',
    gpa:        v => !v ? 'GPA is required' : isNaN(v) || +v < 0 || +v > 4 ? 'Must be 0.0–4.0' : '',
    grade:      v => !v ? 'Select a grade' : '',
    phone:      v => v && !/^[\d\s\-+()]{7,15}$/.test(v) ? 'Invalid phone format' : '',
  };

  const validate = (data = form) => Object.fromEntries(Object.entries(rules).map(([k, fn]) => [k, fn(data[k] ?? '')]));
  const visibleErrors = errs => Object.fromEntries(Object.entries(errs).filter(([,v]) => v));

  const onChange = e => {
    const { name, value } = e.target;
    const next = { ...form, [name]: value };
    setForm(next);
    if (touched[name]) setErrors(prev => ({ ...prev, [name]: rules[name]?.(value) || '' }));
  };

  const onBlur = e => {
    const { name } = e.target;
    setTouched(p => ({ ...p, [name]: true }));
    setErrors(p => ({ ...p, [name]: rules[name]?.(form[name] || '') || '' }));
  };

  const STEPS = [
    { label: 'Basic Info', fields: ['name','email','rollNo'] },
    { label: 'Academic', fields: ['department','semester','gpa','grade','status'] },
    { label: 'Contact', fields: ['phone','address','courses'] },
  ];

  const stepErrors = idx => {
    const errs = validate();
    return STEPS[idx].fields.some(f => errs[f]);
  };

  const goNext = () => {
    const stepFields = STEPS[step].fields;
    const newTouched = { ...touched, ...Object.fromEntries(stepFields.map(f => [f, true])) };
    setTouched(newTouched);
    const errs = validate();
    setErrors(errs);
    const hasErr = stepFields.some(f => errs[f]);
    if (!hasErr) setStep(s => s + 1);
  };

  const handleSubmit = e => {
    e.preventDefault();
    const allTouched = Object.fromEntries(Object.keys(EMPTY).map(k => [k, true]));
    setTouched(allTouched);
    const errs = validate();
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) return;
    onSubmit({ ...form, gpa: parseFloat(form.gpa), courses: form.courses ? form.courses.split(',').map(c => c.trim()).filter(Boolean) : [] });
  };

  const fProps = name => ({
    name, value: form[name] || '', onChange, onBlur,
    className: `field-input${errors[name] && touched[name] ? ' is-error' : ''}`,
  });

  return (
    <div className="sf">
      {/* Step indicator */}
      {!initial && (
        <div className="sf-steps">
          {STEPS.map((s, i) => (
            <button key={i} type="button" className={`sf-step ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}
              onClick={() => i < step && setStep(i)}>
              <div className="sf-step-dot">{i < step ? '✓' : i + 1}</div>
              <span>{s.label}</span>
            </button>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Step 0 or edit: Basic */}
        {(step === 0 || initial) && (
          <div className="sf-section">
            {!initial && <div className="sf-section-title">Basic Information</div>}
            <div className="sf-grid">
              <div className="field">
                <label className="field-label">Full Name *</label>
                <input {...fProps('name')} placeholder="e.g. Aisha Khan" />
                {errors.name && touched.name && <span className="field-error">⚠ {errors.name}</span>}
              </div>
              <div className="field">
                <label className="field-label">Email Address *</label>
                <input {...fProps('email')} type="email" placeholder="student@university.edu" />
                {errors.email && touched.email && <span className="field-error">⚠ {errors.email}</span>}
              </div>
              <div className="field sf-full">
                <label className="field-label">Roll Number *</label>
                <input {...fProps('rollNo')} placeholder="CS-2021-001" />
                {errors.rollNo && touched.rollNo && <span className="field-error">⚠ {errors.rollNo}</span>}
              </div>
            </div>
          </div>
        )}

        {/* Step 1 or edit: Academic */}
        {(step === 1 || initial) && (
          <div className="sf-section">
            {!initial && <div className="sf-section-title">Academic Details</div>}
            <div className="sf-grid">
              <div className="field">
                <label className="field-label">Department *</label>
                <select name="department" value={form.department} onChange={onChange} onBlur={onBlur}
                  className={`field-select${errors.department && touched.department ? ' is-error' : ''}`}>
                  <option value="">Select department</option>
                  {DEPTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                {errors.department && touched.department && <span className="field-error">⚠ {errors.department}</span>}
              </div>
              <div className="field">
                <label className="field-label">Semester *</label>
                <select name="semester" value={form.semester} onChange={onChange} onBlur={onBlur}
                  className={`field-select${errors.semester && touched.semester ? ' is-error' : ''}`}>
                  <option value="">Select semester</option>
                  {SEMESTERS.map(s => <option key={s} value={s}>{s} Semester</option>)}
                </select>
                {errors.semester && touched.semester && <span className="field-error">⚠ {errors.semester}</span>}
              </div>
              <div className="field">
                <label className="field-label">GPA *</label>
                <input {...fProps('gpa')} type="number" step="0.01" min="0" max="4" placeholder="0.00 – 4.00" />
                {errors.gpa && touched.gpa && <span className="field-error">⚠ {errors.gpa}</span>}
              </div>
              <div className="field">
                <label className="field-label">Grade *</label>
                <select name="grade" value={form.grade} onChange={onChange} onBlur={onBlur}
                  className={`field-select${errors.grade && touched.grade ? ' is-error' : ''}`}>
                  <option value="">Select grade</option>
                  {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
                {errors.grade && touched.grade && <span className="field-error">⚠ {errors.grade}</span>}
              </div>
              <div className="field">
                <label className="field-label">Status</label>
                <select name="status" value={form.status} onChange={onChange} className="field-select">
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 2 or edit: Contact */}
        {(step === 2 || initial) && (
          <div className="sf-section">
            {!initial && <div className="sf-section-title">Contact & Courses</div>}
            <div className="sf-grid">
              <div className="field">
                <label className="field-label">Phone</label>
                <input {...fProps('phone')} placeholder="0300-1234567" />
                {errors.phone && touched.phone && <span className="field-error">⚠ {errors.phone}</span>}
              </div>
              <div className="field">
                <label className="field-label">Address</label>
                <input name="address" value={form.address} onChange={onChange} className="field-input" placeholder="City, Province" />
              </div>
              <div className="field sf-full">
                <label className="field-label">
                  Enrolled Courses
                  <span style={{ color: 'var(--fg-4)', fontWeight: 400, textTransform: 'none', letterSpacing: 0, marginLeft: 6, fontSize: 11 }}>(comma-separated)</span>
                </label>
                <input name="courses" value={form.courses} onChange={onChange} className="field-input"
                  placeholder="Data Structures, Algorithms, Web Dev" />
              </div>
            </div>
          </div>
        )}

        <div className="sf-footer">
          <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>
          <div style={{ display: 'flex', gap: 8 }}>
            {!initial && step > 0 && (
              <button type="button" className="btn btn-ghost" onClick={() => setStep(s => s - 1)}>← Back</button>
            )}
            {!initial && step < 2 ? (
              <button type="button" className="btn btn-primary" onClick={goNext}>
                Continue →
              </button>
            ) : (
              <button type="submit" className="btn btn-primary">
                {initial ? '✓ Save Changes' : '✓ Add Student'}
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
