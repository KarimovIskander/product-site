export const authService = {
  initDemoUsers: () => {
    if (!localStorage.getItem('registered_users')) {
      const demoUsers = [
        {
          id: 1,
          username: 'user',
          email: 'user@example.com',
          password: '123456',
          createdAt: new Date().toISOString(),
          isActive: true
        }
      ];
      localStorage.setItem('registered_users', JSON.stringify(demoUsers));
    }
  },

  registerUser: (userData) => {
    const users = JSON.parse(localStorage.getItem('registered_users') || '[]');
    
    const usernameExists = users.some(u => u.username === userData.username);
    const emailExists = users.some(u => u.email === userData.email);
    
    if (usernameExists) {
      throw new Error('Имя пользователя уже занято');
    }
    
    if (emailExists) {
      throw new Error('Email уже зарегистрирован');
    }
    
    const newUser = {
      id: Date.now(), 
      username: userData.username,
      email: userData.email,
      password: userData.password, 
      createdAt: new Date().toISOString(),
      isActive: true,
      lastLogin: null
    };
    
    users.push(newUser);
    localStorage.setItem('registered_users', JSON.stringify(users));
    
    return newUser;
  },

  loginUser: (username, password) => {
    const users = JSON.parse(localStorage.getItem('registered_users') || '[]');
    const user = users.find(u => 
      u.username === username && u.password === password && u.isActive
    );
    
    if (!user) {
      throw new Error('Неверное имя пользователя или пароль');
    }

    user.lastLogin = new Date().toISOString();
    localStorage.setItem('registered_users', JSON.stringify(users));
    
    return user;
  },

  checkUserExists: (username, email) => {
    const users = JSON.parse(localStorage.getItem('registered_users') || '[]');
    return {
      usernameExists: users.some(u => u.username === username),
      emailExists: users.some(u => u.email === email)
    };
  },

  getAllUsers: () => {
    return JSON.parse(localStorage.getItem('registered_users') || '[]');
  },

  deleteUser: (userId) => {
    const users = JSON.parse(localStorage.getItem('registered_users') || '[]');
    const filteredUsers = users.filter(u => u.id !== userId);
    localStorage.setItem('registered_users', JSON.stringify(filteredUsers));
  },

  loginWithProvider: async (username, password, loginCallback) => {
    const user = authService.loginUser(username, password);
    
    if (loginCallback) {
      loginCallback(user.username, user.id);
    }
    
    return user;
  },
  
  registerWithProvider: async (userData, loginCallback) => {
    const newUser = authService.registerUser(userData);
    if (loginCallback) {
      loginCallback(newUser.username, newUser.id);
    }
    
    return newUser;
  }
};