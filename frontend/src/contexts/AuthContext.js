import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUsers, setCurrentUser, getCurrentUser } from '../data/mockData';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in (from localStorage)
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setCurrentUser(userData);
    }
    setLoading(false);
  }, []);

  const login = async (email, password, role) => {
    try {
      // Mock authentication - find user by email and role
      let foundUser = null;
      
      if (role === 'student') {
        foundUser = mockUsers.students.find(u => u.email === email);
      } else if (role === 'teacher') {
        foundUser = mockUsers.teachers.find(u => u.email === email);
      } else if (role === 'admin') {
        foundUser = mockUsers.admins.find(u => u.email === email);
      }

      if (foundUser && password === 'password123') { // Mock password
        setUser(foundUser);
        setCurrentUser(foundUser);
        localStorage.setItem('currentUser', JSON.stringify(foundUser));
        return { success: true, user: foundUser };
      } else {
        return { success: false, error: 'Invalid credentials' };
      }
    } catch (error) {
      return { success: false, error: 'Login failed' };
    }
  };

  const signup = async (userData) => {
    try {
      // Mock signup - create new user
      const newUser = {
        id: `${userData.role}${Date.now()}`,
        ...userData,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.name}`,
        joinedDate: new Date().toISOString().split('T')[0]
      };

      // Add to appropriate user array
      if (userData.role === 'student') {
        mockUsers.students.push({
          ...newUser,
          totalTests: 0,
          averageScore: 0
        });
      } else if (userData.role === 'teacher') {
        mockUsers.teachers.push({
          ...newUser,
          studentsCount: 0,
          testsCreated: 0
        });
      }

      setUser(newUser);
      setCurrentUser(newUser);
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      return { success: true, user: newUser };
    } catch (error) {
      return { success: false, error: 'Signup failed' };
    }
  };

  const logout = () => {
    setUser(null);
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const value = {
    user,
    login,
    signup,
    logout,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};