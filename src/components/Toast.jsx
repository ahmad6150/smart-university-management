import { useApp } from '../context/AppContext';

const ICONS = {
  success: '✓',
  error: '✕',
  info: 'i',
};

export default function Toast() {
  const { toasts } = useApp();
  if (!toasts.length) return null;
  return (
    <div className="toast-wrap">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          <div className="toast-icon">{ICONS[t.type]}</div>
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
