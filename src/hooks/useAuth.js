import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return {
    isAuthenticated: context.isAuthenticated,
    username: context.user?.username || null,
    userId: context.user?.id || null,
    user: context.user,
    login: context.login,
    logout: context.logout
  };
};