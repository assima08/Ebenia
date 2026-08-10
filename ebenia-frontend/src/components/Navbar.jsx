import { useEffect, useState } from 'react';

function Navbar() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch('https://localhost:7120/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error('Erreur chargement catégories:', err));
  }, []);

  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="max-w-screen-xl mx-auto px-6 py-4 grid grid-cols-3 items-center">
        
        {/* Colonne gauche — Logo */}
        <div className="justify-self-start">
          <a href="/" className="font-display text-2xl tracking-widest text-neutral-900">
            EBENIA
          </a>
        </div>

        {/* Colonne centre — Catégories */}
        <ul className="justify-self-center flex items-center gap-8 text-sm font-medium text-neutral-700">
          <li>
            <a href="/" className="border-b-2 border-neutral-900 pb-1">ACCUEIL</a>
          </li>
          {categories.map(category => (
            <li key={category.id}>
              
                <a href={`/categorie/${category.id}`}
                className="hover:text-neutral-900 uppercase"
              >
                {category.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Colonne droite — Icônes */}
        <div className="justify-self-end flex items-center gap-5 text-neutral-700">
          <button aria-label="Recherche">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button aria-label="Compte">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </button>
          <button aria-label="Panier" className="relative">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
              0
            </span>
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;