import { useState, useEffect } from 'react';
import AuthContext from './AuthContext';

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    const username = localStorage.getItem('username') || null;
    const userId = localStorage.getItem('user_id') || null;
    
    if (isAuthenticated && username) {
      return {
        isAuthenticated: true,
        user: { 
          username, 
          id: userId,
          role: username === 'admin' ? 'admin' : 'user' 
        }
      };
    }
    const savedAuth = localStorage.getItem('auth');
    if (savedAuth) {
      return JSON.parse(savedAuth);
    }
    
    return { 
      isAuthenticated: false, 
      user: null 
    };
  });

  useEffect(() => {
    if (authState.isAuthenticated && authState.user) {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('username', authState.user.username);
      localStorage.setItem('user_id', authState.user.id || '');
      localStorage.setItem('auth', JSON.stringify(authState));
    } else {
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('username');
      localStorage.removeItem('user_id');
      localStorage.setItem('auth', JSON.stringify(authState));
    }
  }, [authState]);

  const login = (username, userId = Date.now()) => {
    setAuthState({
      isAuthenticated: true,
      user: { 
        username, 
        id: userId,
        role: username === 'admin' ? 'admin' : 'user' 
      }
    });
  };

  const logout = () => {
    setAuthState({ 
      isAuthenticated: false, 
      user: null 
    });
  };

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated: authState.isAuthenticated,
      user: authState.user,
      login, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
};