import { useState, useEffect } from 'react';
import { useStudents } from '../context/StudentContext';
import { useApp } from '../context/AppContext';
import StudentList from '../components/StudentList';
import StudentForm from '../components/StudentForm';
import './Students.css';

export default function Students() {
  const { students, addStudent, updateStudent, deleteStudent } = useStudents();
  const { addToast } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    document.title = 'Students — EduTrack Pro';
    return () => { document.title = 'EduTrack Pro'; };
  }, []);

  const openAdd = () => { setEditTarget(null); setModalOpen(true); };
  const openEdit = (s) => { setEditTarget(s); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditTarget(null); };

  const handleSubmit = (data) => {
    if (editTarget) {
      updateStudent(editTarget.id, data);
      addToast(`${data.name} updated successfully`, 'success');
    } else {
      addStudent(data);
      addToast(`${data.name} added to the system`, 'success');
    }
    closeModal();
  };

  const handleDelete = () => {
    const s = students.find(x => x.id === deleteTarget);
    deleteStudent(deleteTarget);
    addToast(`${s?.name || 'Student'} removed`, 'error');
    setDeleteTarget(null);
  };

  const handleBulkDelete = (ids) => {
    ids.forEach(deleteStudent);
    addToast(`${ids.length} students removed`, 'error');
  };

  const handleBulkStatus = (ids, value) => {
    ids.forEach(id => {
      const student = students.find(s => s.id === id);
      if (student) updateStudent(id, { ...student, status: value });
    });
    addToast(`${ids.length} records updated to ${value}`, 'success');
  };

  return (
    <main className="students-pg">
      <div className="container">
        <div className="pg-hdr anim-1">
          <div>
            <h1 className="pg-title">Students</h1>
            <p className="pg-sub">{students.length} record{students.length !== 1 ? 's' : ''} in the system</p>
          </div>
          <button className="btn btn-primary" onClick={openAdd}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
            Add Student
          </button>
        </div>

        <div className="anim-2">
          <StudentList
            students={students}
            onDelete={id => setDeleteTarget(id)}
            onEdit={openEdit}
            onBulkDelete={handleBulkDelete}
            onBulkStatus={handleBulkStatus}
          />
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && closeModal()}>
          <div className="modal" style={{ maxWidth: 600 }}>
            <div className="modal-hdr">
              <h2 className="modal-title">
                {editTarget ? `Edit — ${editTarget.name}` : 'Add New Student'}
              </h2>
              <button className="btn btn-ghost btn-icon btn-sm" onClick={closeModal}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>
            <StudentForm initial={editTarget} onSubmit={handleSubmit} onCancel={closeModal} />
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteTarget && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setDeleteTarget(null)}>
          <div className="modal" style={{ maxWidth: 420 }}>
            <div className="modal-hdr">
              <h2 className="modal-title">Confirm Deletion</h2>
              <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setDeleteTarget(null)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>
            <div className="delete-body">
              <div className="delete-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="3,6 5,6 21,6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
              </div>
              <div>
                <p className="delete-msg">
                  Are you sure you want to remove <strong>{students.find(s => s.id === deleteTarget)?.name}</strong>?
                </p>
                <p className="delete-warn">This action cannot be undone.</p>
              </div>
            </div>
            <div className="delete-actions">
              <button className="btn btn-outline" onClick={() => setDeleteTarget(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={handleDelete}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3,6 5,6 21,6"/><path d="M19 6l-1 14H6L5 6"/></svg>
                Delete Student
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
