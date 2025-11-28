import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './LoginRegister.css';
import LogoImage from '../assets/logo.png';
// Import hook dari context
import { useAuth } from './context/AuthContext'; 

const LoginRegister = () => {
  const [isActive, setIsActive] = useState(false);
  const { login, register } = useAuth(); // Ambil fungsi dari context

  // State untuk form Sign In
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');

  // State untuk form Sign Up
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');

  const handleRegisterClick = () => {
    setIsActive(true);
  };

  const handleLoginClick = () => {
    setIsActive(false);
  };

  // Panggil fungsi login dari context
  const handleSignIn = (e) => {
    e.preventDefault();
    login(signInEmail, signInPassword); // Panggil fungsi login
    // Input form akan dibersihkan atau di-reset setelah berhasil login (ditangani di context/router)
  };

  // Panggil fungsi register dari context
  const handleSignUp = (e) => {
    e.preventDefault();
    register(signUpName, signUpEmail, signUpPassword); // Panggil fungsi register
  };

  return (
    <div className={`container ${isActive ? 'active' : ''}`} id="container">
      {/* Sign Up Form */}
      <div className="form-container sign-up">
        <form onSubmit={handleSignUp}> 
          <img height="100px" src={LogoImage} alt="Recipe Logo" />
          <h2>Buat Akun</h2>
          <span>Daftar dengan Email</span>
          <input 
            type="text" 
            placeholder="Nama" 
            value={signUpName}
            onChange={(e) => setSignUpName(e.target.value)} 
            required
          />
          <input 
            type="email" 
            placeholder="Masukkan Email" 
            value={signUpEmail}
            onChange={(e) => setSignUpEmail(e.target.value)} 
            required
          />
          <input 
            type="password" 
            placeholder="Masukkan Kata Sandi" 
            value={signUpPassword}
            onChange={(e) => setSignUpPassword(e.target.value)} 
            required
          />
          <button type="submit">Sign Up</button>
        </form>
      </div>

      {/* Sign In Form */}
      <div className="form-container sign-in">
        <form onSubmit={handleSignIn}>
          <img height="100px" src={LogoImage} alt="Recipe Logo" />
          <h2>Sign In</h2>
          <span>Masuk Dengan Email & Kata Sandi</span>
          <input
            type="email"
            placeholder="Masukkan Email"
            value={signInEmail}
            onChange={(e) => setSignInEmail(e.target.value)} 
            required
          />
          <input
            type="password"
            placeholder="Masukkan Kata Sandi"
            value={signInPassword}
            onChange={(e) => setSignInPassword(e.target.value)} 
            required
          />
          <a href="#">Lupa Kata Sandi?</a>
          <button type="submit">Sign In</button>
        </form>
      </div>

      {/* Toggle Container (Tidak Berubah) */}
      <div className="toggle-container">
        {/* ... Konten Toggle ... */}
      </div>
    </div>
  );
};

export default LoginRegister;