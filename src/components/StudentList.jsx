import { useEffect, useState, useMemo } from 'react';
import { StudentGridCard, StudentTableRow } from './StudentCard';
import './StudentList.css';

const DEPARTMENTS = ['Computer Science','Electrical Engineering','Mechanical Engineering','Business Administration','Civil Engineering','Mathematics','Physics'];

export default function StudentList({ students, onDelete, onEdit, onBulkDelete, onBulkStatus }) {
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('');
  const [grade, setGrade] = useState('');
  const [status, setStatus] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [view, setView] = useState('table');
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);
  const pageSize = 8;

  const departments = useMemo(() => [...new Set(students.map(s => s.department))].sort(), [students]);

  const filtered = useMemo(() => {
    let list = [...students];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.rollNo.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q)
      );
    }
    if (dept) list = list.filter(s => s.department === dept);
    if (grade) list = list.filter(s => s.grade === grade);
    if (status) list = list.filter(s => s.status === status);

    const sorts = {
      newest: (a, b) => b.id - a.id,
      oldest: (a, b) => a.id - b.id,
      name:   (a, b) => a.name.localeCompare(b.name),
      gpa:    (a, b) => b.gpa - a.gpa,
      attend: (a, b) => (b.attendance ?? 0) - (a.attendance ?? 0),
    };
    list.sort(sorts[sortBy] || sorts.newest);
    return list;
  }, [students, search, dept, grade, status, sortBy]);

  const hasFilters = search || dept || grade || status;
  const clearAll = () => { setSearch(''); setDept(''); setGrade(''); setStatus(''); };
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);
  const pageIds = paged.map(s => s.id);
  const allPageSelected = pageIds.length > 0 && pageIds.every(id => selectedIds.includes(id));

  useEffect(() => {
    setPage(1);
  }, [search, dept, grade, status, sortBy, view]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const toggleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const toggleSelectPage = () => {
    setSelectedIds(prev => allPageSelected
      ? prev.filter(id => !pageIds.includes(id))
      : [...new Set([...prev, ...pageIds])]);
  };

  return (
    <div className="sl">
      {/* Toolbar */}
      <div className="sl-toolbar">
        <div className="sl-search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sl-search-icon"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          <input
            className="sl-search-input"
            placeholder="Search name, roll no, email, department…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className="sl-search-clear" onClick={() => setSearch('')}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          )}
        </div>

        <div className="sl-filters">
          <select className="sl-select" value={dept} onChange={e => setDept(e.target.value)}>
            <option value="">All Departments</option>
            {departments.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <select className="sl-select" value={grade} onChange={e => setGrade(e.target.value)}>
            <option value="">All Grades</option>
            {['A','B','C','D','F'].map(g => <option key={g} value={g}>Grade {g}</option>)}
          </select>
          <select className="sl-select" value={status} onChange={e => setStatus(e.target.value)}>
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <select className="sl-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="name">Name A–Z</option>
            <option value="gpa">Highest GPA</option>
            <option value="attend">Attendance</option>
          </select>
          {hasFilters && (
            <button className="btn btn-ghost btn-sm" onClick={clearAll}>Clear filters</button>
          )}
        </div>

        <div className="sl-view-toggle">
          <button className={`btn btn-ghost btn-icon btn-sm ${view === 'table' ? 'vt-active' : ''}`} onClick={() => setView('table')} title="Table view">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
          </button>
          <button className={`btn btn-ghost btn-icon btn-sm ${view === 'grid' ? 'vt-active' : ''}`} onClick={() => setView('grid')} title="Grid view">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
          </button>
        </div>
      </div>

      {/* Results bar */}
      <div className="sl-results-bar">
        <span className="sl-count">{filtered.length} student{filtered.length !== 1 ? 's' : ''}</span>
        {hasFilters && <span className="sl-count-sub"> — filtered from {students.length} total</span>}
        <span className="sl-count-sub"> — page {page}/{totalPages}</span>
      </div>

      {selectedIds.length > 0 && (
        <div className="sl-bulkbar">
          <span><strong>{selectedIds.length}</strong> selected</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-outline btn-sm" onClick={() => onBulkStatus?.(selectedIds, 'active')}>Mark Active</button>
            <button className="btn btn-outline btn-sm" onClick={() => onBulkStatus?.(selectedIds, 'inactive')}>Mark Inactive</button>
            <button className="btn btn-danger btn-sm" onClick={() => { onBulkDelete?.(selectedIds); setSelectedIds([]); }}>Delete Selected</button>
            <button className="btn btn-ghost btn-sm" onClick={() => setSelectedIds([])}>Clear</button>
          </div>
        </div>
      )}

      {/* Content */}
      {filtered.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">🔍</div>
          <div className="empty-title">No students found</div>
          <div className="empty-sub">Try adjusting your search or clearing the filters.</div>
          {hasFilters && <button className="btn btn-ghost btn-sm" onClick={clearAll} style={{ marginTop: 10 }}>Clear all filters</button>}
        </div>
      ) : view === 'grid' ? (
        <div className="sl-grid">
          {paged.map(s => (
            <StudentGridCard key={s.id} student={s} onDelete={onDelete} onEdit={onEdit} />
          ))}
        </div>
      ) : (
        <div className="sl-table-wrap">
          <table className="sl-table">
            <thead>
              <tr>
                <th><input type="checkbox" checked={allPageSelected} onChange={toggleSelectPage} /></th>
                {['Student', 'Roll No', 'Department', 'Sem.', 'GPA / Grade', 'Attendance', 'Status', ''].map(h => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map((s, i) => (
                <StudentTableRow key={s.id} student={s} onDelete={onDelete} onEdit={onEdit} index={i}
                  selected={selectedIds.includes(s.id)} onToggleSelect={toggleSelect} />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {filtered.length > pageSize && (
        <div className="sl-pagination">
          <button className="btn btn-outline btn-sm" disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))}>Previous</button>
          <div className="sl-pages">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} className={`btn btn-sm ${p === page ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setPage(p)}>{p}</button>
            ))}
          </div>
          <button className="btn btn-outline btn-sm" disabled={page === totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))}>Next</button>
        </div>
      )}
    </div>
  );
}
