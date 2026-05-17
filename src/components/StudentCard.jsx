import { Link } from 'react-router-dom';
import './StudentCard.css';

function Avatar({ name, color, size = 40 }) {
  return (
    <div className="s-avatar" style={{ width: size, height: size, background: color + '22', border: `2px solid ${color}44`, color }}>
      {name}
    </div>
  );
}

export function StudentGridCard({ student, onDelete, onEdit }) {
  const gpaColor = student.gpa >= 3.5 ? 'var(--teal)' : student.gpa >= 3.0 ? 'var(--blue)' : student.gpa >= 2.0 ? 'var(--amber)' : 'var(--rose)';
  const gpaWidth = (student.gpa / 4) * 100;

  return (
    <div className="sgc anim-1">
      <div className="sgc-top">
        <Avatar name={student.avatar} color={student.color} size={46} />
        <div className="sgc-status">
          <span className={`badge badge-${student.status}`}>{student.status}</span>
        </div>
      </div>

      <div className="sgc-body">
        <Link to={`/students/${student.id}`} className="sgc-name">{student.name}</Link>
        <div className="sgc-roll">{student.rollNo}</div>
        <div className="sgc-dept">{student.department}</div>
      </div>

      <div className="sgc-metrics">
        <div className="sgc-metric">
          <span className="sgc-metric-val" style={{ color: gpaColor }}>{student.gpa.toFixed(2)}</span>
          <span className="sgc-metric-key">GPA</span>
        </div>
        <div className="sgc-metric-div" />
        <div className="sgc-metric">
          <span className="sgc-metric-val">{student.attendance ?? '—'}%</span>
          <span className="sgc-metric-key">Attend.</span>
        </div>
        <div className="sgc-metric-div" />
        <div className="sgc-metric">
          <span className={`badge badge-${student.grade}`}>{student.grade}</span>
          <span className="sgc-metric-key">Grade</span>
        </div>
      </div>

      <div className="sgc-bar">
        <div className="sgc-bar-fill" style={{ width: `${gpaWidth}%`, background: gpaColor }} />
      </div>

      <div className="sgc-footer">
        <Link to={`/students/${student.id}`} className="btn btn-ghost btn-sm">View</Link>
        <button className="btn btn-ghost btn-sm" onClick={() => onEdit(student)}>Edit</button>
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(student.id)}>Delete</button>
      </div>
    </div>
  );
}

export function StudentTableRow({ student, onDelete, onEdit, index, selected, onToggleSelect }) {
  const gpaColor = student.gpa >= 3.5 ? 'var(--teal)' : student.gpa >= 3.0 ? 'var(--blue)' : student.gpa >= 2.0 ? 'var(--amber)' : 'var(--rose)';
  return (
    <tr className="str" style={{ animationDelay: `${index * 0.03}s` }}>
      <td>
        <input type="checkbox" checked={selected} onChange={() => onToggleSelect?.(student.id)} />
      </td>
      <td>
        <div className="str-identity">
          <Avatar name={student.avatar} color={student.color} size={34} />
          <div>
            <Link to={`/students/${student.id}`} className="str-name">{student.name}</Link>
            <div className="str-email">{student.email}</div>
          </div>
        </div>
      </td>
      <td><span className="str-roll">{student.rollNo}</span></td>
      <td><span className="str-dept">{student.department}</span></td>
      <td><span className="str-sem">{student.semester}</span></td>
      <td>
        <div className="str-gpa">
          <span style={{ color: gpaColor, fontWeight: 700, fontSize: 14 }}>{student.gpa.toFixed(2)}</span>
          <span className={`badge badge-${student.grade}`}>{student.grade}</span>
        </div>
      </td>
      <td>
        <div className="str-attend">
          <div className="str-attend-bar">
            <div className="str-attend-fill" style={{ width: `${student.attendance ?? 0}%`, background: (student.attendance ?? 0) >= 90 ? 'var(--teal)' : (student.attendance ?? 0) >= 75 ? 'var(--amber)' : 'var(--rose)' }} />
          </div>
          <span>{student.attendance ?? '—'}%</span>
        </div>
      </td>
      <td><span className={`badge badge-${student.status}`}>{student.status}</span></td>
      <td>
        <div className="str-actions">
          <Link to={`/students/${student.id}`} className="btn btn-ghost btn-icon btn-sm" title="View">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </Link>
          <button className="btn btn-ghost btn-icon btn-sm" onClick={() => onEdit(student)} title="Edit">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button className="btn btn-danger btn-icon btn-sm" onClick={() => onDelete(student.id)} title="Delete">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3,6 5,6 21,6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
          </button>
        </div>
      </td>
    </tr>
  );
}
