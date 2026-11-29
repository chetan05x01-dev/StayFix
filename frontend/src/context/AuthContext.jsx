import { createContext, useContext, useState, useEffect } from 'react';

// Student aur Admin ke session alag-alag keys me — taaki dono ek sath
// alag tabs me login reh sakein (ek dusre ko overwrite na karein).
const STUDENT_KEY = 'stayfix_student';
const ADMIN_KEY = 'stayfix_admin';
const LEGACY_KEY = 'user';

function read(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [studentUser, setStudentUser] = useState(() => read(STUDENT_KEY));
  const [adminUser, setAdminUser] = useState(() => read(ADMIN_KEY));

  // Purane single-key session ko ek baar role-wise migrate karo
  useEffect(() => {
    const legacy = read(LEGACY_KEY);
    if (legacy) {
      if ((legacy.role || '').toLowerCase() === 'admin' && !read(ADMIN_KEY)) {
        localStorage.setItem(ADMIN_KEY, JSON.stringify(legacy));
        setAdminUser(legacy);
      } else if ((legacy.role || '').toLowerCase() !== 'admin' && !read(STUDENT_KEY)) {
        localStorage.setItem(STUDENT_KEY, JSON.stringify(legacy));
        setStudentUser(legacy);
      }
      localStorage.removeItem(LEGACY_KEY);
    }
  }, []);

  // Dusre tab me login/logout ho to state sync karo
  useEffect(() => {
    const sync = () => {
      setStudentUser(read(STUDENT_KEY));
      setAdminUser(read(ADMIN_KEY));
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const loginStudent = (u) => {
    localStorage.setItem(STUDENT_KEY, JSON.stringify(u));
    setStudentUser(u);
  };
  const loginAdmin = (u) => {
    localStorage.setItem(ADMIN_KEY, JSON.stringify(u));
    setAdminUser(u);
  };
  const logoutStudent = () => {
    localStorage.removeItem(STUDENT_KEY);
    setStudentUser(null);
  };
  const logoutAdmin = () => {
    localStorage.removeItem(ADMIN_KEY);
    setAdminUser(null);
  };
  const logoutAll = () => {
    logoutStudent();
    logoutAdmin();
  };

  return (
    <AuthContext.Provider
      value={{
        studentUser,
        adminUser,
        user: studentUser, // backward compat (student pages)
        loginStudent,
        loginAdmin,
        logoutStudent,
        logoutAdmin,
        logout: logoutAll,
        login: loginStudent,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
