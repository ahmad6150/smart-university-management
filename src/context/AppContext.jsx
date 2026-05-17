import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('sms-theme') || 'light');
  const [toasts, setToasts] = useState([]);
  const [role, setRole] = useState(() => localStorage.getItem('sms-role') || 'admin');
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'AI assistant enabled', time: 'just now' },
    { id: 2, title: 'Fee payment gateway synced', time: '3m ago' },
    { id: 3, title: 'Transport tracker updated', time: '12m ago' },
  ]);

  const toggleTheme = useCallback(() => {
    setTheme(t => {
      const next = t === 'dark' ? 'light' : 'dark';
      localStorage.setItem('sms-theme', next);
      return next;
    });
  }, []);

  const addToast = useCallback((message, type = 'info', duration = 3500) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration);
  }, []);

  useEffect(() => {
    localStorage.setItem('sms-role', role);
  }, [role]);

  useEffect(() => {
    const labels = [
      'QR scanner ping received',
      'Parent portal viewed report card',
      'New assignment uploaded',
      'Scholarship request submitted',
      'Hostel allocation changed',
    ];
    const timer = setInterval(() => {
      const title = labels[Math.floor(Math.random() * labels.length)];
      setNotifications(prev => [{ id: Date.now(), title, time: 'just now' }, ...prev].slice(0, 6));
    }, 18000);
    return () => clearInterval(timer);
  }, []);

  return (
    <AppContext.Provider value={{ theme, toggleTheme, toasts, addToast, role, setRole, notifications }}>
      <div data-theme={theme} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {children}
      </div>
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
