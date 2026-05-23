import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('jacoUser');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback((email, password) => {
    // Simulated login
    if (email && password) {
      const userData = {
        id: 1,
        name: email.split('@')[0].replace(/\./g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        email,
        role: email === 'admin@jaco.com' ? 'admin' : 'user',
        avatar: email.charAt(0).toUpperCase(),
        joinDate: new Date().toISOString(),
        bookings: [],
      };
      setUser(userData);
      localStorage.setItem('jacoUser', JSON.stringify(userData));
      return { success: true, user: userData };
    }
    return { success: false, error: 'Invalid credentials' };
  }, []);

  const signup = useCallback((name, email, password) => {
    if (name && email && password) {
      const userData = {
        id: Date.now(),
        name,
        email,
        role: 'user',
        avatar: name.charAt(0).toUpperCase(),
        joinDate: new Date().toISOString(),
        bookings: [],
      };
      setUser(userData);
      localStorage.setItem('jacoUser', JSON.stringify(userData));
      return { success: true, user: userData };
    }
    return { success: false, error: 'Please fill all fields' };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('jacoUser');
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAdmin: user?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
