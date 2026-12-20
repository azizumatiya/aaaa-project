import React, { createContext, useState, useEffect, useContext } from 'react';
import { login as apiLogin, register as apiRegister, verifyOTP } from '../services/api';
import mockData from '../services/mockData';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on app load
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      // Check if user exists in mock data
      let user = mockData.users.find(u => 
        u.email === credentials.email && u.password === credentials.password
      );
      
      // If not found in mock data, check localStorage
      if (!user) {
        const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
        user = existingUsers.find(u => 
          u.email === credentials.email && u.password === credentials.password
        );
      }
      
      if (!user) {
        throw new Error('Invalid email or password');
      }
      
      setUser(user);
      localStorage.setItem('user', JSON.stringify(user));
      return { success: true, user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const register = async (userData) => {
    try {
      // Check if email already exists in localStorage
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
      const emailExists = existingUsers.some(user => user.email === userData.email);
      
      // Also check if email exists in mock data
      const emailExistsInMock = mockData.users.some(user => user.email === userData.email);
      
      if (emailExists || emailExistsInMock) {
        return { success: false, error: 'Email already registered. Please use a different email.' };
      }
      
      const response = await apiRegister(userData);
      
      // Add the new user to localStorage
      const newUser = {
        id: 'user-' + Date.now(),
        name: userData.name,
        email: userData.email,
        password: userData.password, // Store password for login validation
        role: userData.role
      };
      existingUsers.push(newUser);
      localStorage.setItem('users', JSON.stringify(existingUsers));
      
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const verifyOtp = async (otpData) => {
    try {
      const response = await verifyOTP(otpData);
      setUser(response.user);
      localStorage.setItem('user', JSON.stringify(response.user));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    login,
    register,
    verifyOtp,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Export the context directly
export { AuthContext };