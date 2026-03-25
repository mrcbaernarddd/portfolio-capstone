import React, { useState, createContext, useContext } from 'react';
type Role = 'admin' | 'receptionist' | null;
interface AuthContextType {
  user: {
    username: string;
    role: Role;
  } | null;
  login: (username: string, password: string, role: Role) => boolean;
  logout: () => void;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const AuthProvider: React.FC<{
  children: ReactNode;
}> = ({ children }) => {
  const [user, setUser] = useState<{
    username: string;
    role: Role;
  } | null>(null);
  const login = (username: string, password: string, role: Role): boolean => {
    // For demo purposes, any login succeeds
    if (username && password) {
      setUser({
        username,
        role
      });
      return true;
    }
    return false;
  };
  const logout = () => {
    setUser(null);
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout
      }}>
      
      {children}
    </AuthContext.Provider>);

};
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};