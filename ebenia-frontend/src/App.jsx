import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import CategoryBanner from './components/CategoryBanner';
import CategoriesList from './pages/admin/CategoriesList';
import CategoryForm from './pages/admin/CategoryForm';
function App() {
  
  return (
    
    <section>
      <Navbar/>
      <Hero/>
      <CategoryBanner/>
      <CategoriesList />
      <CategoryForm/>
      <Footer/>
    </section>
  );
}

export default App;