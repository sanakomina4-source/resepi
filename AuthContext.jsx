// src/context/AuthContext.js
import React, { createContext, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

// 1. Buat Context
const AuthContext = createContext();

// Hook kustom untuk memudahkan penggunaan
export const useAuth = () => useContext(AuthContext);

// 2. Buat Provider Component
export const AuthProvider = ({ children }) => {
  // Ganti 'false' dengan logika pemeriksaan LocalStorage/Cookies 
  // untuk mempertahankan sesi
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null); // Menyimpan data pengguna

  const navigate = useNavigate();

  // Fungsi Login (Ini akan berkomunikasi dengan API backend)
  const login = async (email, password) => {
    try {
      // --- Logika API Login Sebenarnya di sini ---
      console.log('API Login Dipanggil:', { email, password });
      
      // Contoh: Simulasi Berhasil
      const userData = { name: 'User Barcode', token: 'fake-token-123' }; 
      
      setIsLoggedIn(true);
      setUser(userData);
      alert('Login Berhasil!');
      navigate('/recipes'); // Arahkan ke halaman resep setelah login

    } catch (error) {
      alert('Login Gagal. Silakan coba lagi.');
      setIsLoggedIn(false);
      setUser(null);
    }
  };

  // Fungsi Register (Ini akan berkomunikasi dengan API backend)
  const register = async (name, email, password) => {
    try {
      // --- Logika API Register Sebenarnya di sini ---
      console.log('API Register Dipanggil:', { name, email, password });
      
      // Contoh: Setelah register, langsung login atau arahkan ke halaman login
      alert('Registrasi Berhasil! Silakan Login.');
      navigate('/login-register'); 

    } catch (error) {
      alert('Registrasi Gagal. Silakan coba lagi.');
    }
  };

  // Fungsi Logout
  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
    // Hapus token dari Local Storage
    navigate('/login-register');
  };

  const value = {
    isLoggedIn,
    user,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};