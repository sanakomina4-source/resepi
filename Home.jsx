import LogoImage from '../assets/logo.png';
import React from 'react';
import HeroCarousel from './HeroCarousel';
import FavoriteFoodCard from './FavoriteFoodCard';
import { heroItems, favoriteFoods } from '../data'; // Perhatikan path, ini naik satu tingkat '..'

const pageContainerStyle = {
    backgroundColor: '#F5E7C6', // Warna latar belakang biru muda
    minHeight: '100vh',
    paddingBottom: '50px',
    fontFamily: 'Roboto, sans-serif',
};

const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 50px',
    backgroundColor: '#FFEE91',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
};

const navMenuStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '25px',
    fontSize: '14px',
    color: '#555',
    fontWeight: '500',
};

const loginButtonStyle = {
    padding: '8px 15px',
    backgroundColor: 'white', 
    color: '#FF8C00', 
    border: '2px solid #FF8C00',
    borderRadius: '25px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px',
    marginLeft: '15px',
};

const addButton = {
    padding: '10px 20px',
    backgroundColor: '#FFA239',
    color: 'white',
    border: 'none',
    borderRadius: '10px', 
    cursor: 'pointer',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    fontSize: '10px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.3)',
};

const mainContentStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
};

const cardContainerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '20px 1%',
    padding: '10px 0',
};

const sectionTitleStyle = {
    textAlign: 'center',
    padding: '12px 40px',
    margin: '40px auto 20px',
    backgroundColor: '#FFA239', // Orange muda
    borderRadius: '30px',
    fontWeight: 'bold',
    color: '#A0522D',
    fontSize: '22px',
};

const logoStyle = {
    height: '40px', // Atur tinggi logo
    width: 'auto',
    borderRadius: '50%',
    marginRight: '5px',
};

const Home = () => {
  return (
    <div style={pageContainerStyle}>
      
      {/* --- HEADER/NAVBAR --- */}
      <header style={headerStyle}>

        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img src={LogoImage} alt="Our Recipe Logo" style={logoStyle} /> 
          
          <button style={loginButtonStyle}>Login/Daftar</button>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={navMenuStyle}>
                <span>Menu</span>
                <span>Kategori</span>
                <span>Favorite</span>
            </div>

             <button style={addButton}>
                + Tambah Resep
            </button>

        </div>
      </header>

      <main style={mainContentStyle}>
        
        {/* --- HERO CAROUSEL (Ayam Penyet) --- */}
        <HeroCarousel items={heroItems} />

        {/* --- MAKANAN TERFAVORIT SECTION HEADER --- */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px'}}>
            <h3 style={sectionTitleStyle}>Makanan Terfavorit</h3>
        </div>

        {/* --- MAKANAN TERFAVORIT CARDS --- */}
        <div style={cardContainerStyle}>
          {favoriteFoods.map((food) => (
            <FavoriteFoodCard key={food.id} food={food} />
          ))}
        </div>

      </main>
    </div>
  );
};

export default Home;