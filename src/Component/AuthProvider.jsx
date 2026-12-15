import { useState } from 'react'
import { AuthContext } from './Contexts.jsx'

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  
  const login = (username, password) => {
    // Simulated login logic
    if (username && password) {
      setUser({ name: username, avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}` });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthProvider }
